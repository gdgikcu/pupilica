import os
import re
import json
import logging
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, validator
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load API key
api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise Exception("GEMINI_API_KEY environment variable not set")

# Configure Gemini
genai.configure(api_key=api_key)

# Initialize the model
model = genai.GenerativeModel('gemini-1.5-flash')

# Initialize FastAPI app
app = FastAPI()

# Request model
class UserInput(BaseModel):
    age: int
    gender: str
    height: float
    weight: float
    symptoms: str
    lab_results: str = ""  # Optional
    drugs: str
    fridge_contents: str = ""  # Optional

    @validator('age')
    def age_must_be_positive(cls, v):
        if v <= 0:
            raise ValueError('Age must be positive')
        return v
    @validator('height', 'weight')
    def must_be_positive(cls, v):
        if v <= 0:
            raise ValueError('Height and Weight must be positive')
        return v

# Optional response model
class RecommendationResponse(BaseModel):
    recommendation: dict

# Clean markdown-like formatting from model output
def clean_markdown(text: str) -> str:
    return re.sub(r"```(?:json)?\n?|```", "", text).strip()

# Extract JSON object from response string
def extract_json_block(text: str) -> str:
    match = re.search(r"\{.*\}", text, re.DOTALL)
    return match.group(0) if match else text.strip()

# Construct prompt string
def build_prompt(user_input: UserInput) -> str:
    prompt = f"""
You are a health assistant. Carefully analyze the lab results below for any vitamin or mineral deficiencies or abnormalities. For each deficiency, provide targeted recommendations for supplements, foods, and lifestyle suggestions in JSON format. Lab results example: Vitamin D: 15 ng/mL (Low), Iron: 50 µg/dL (Low), Calcium: 9.5 mg/dL (Normal).

Given the user data below, provide supplements, foods, and general health suggestions in JSON format:

Age: {user_input.age}
Gender: {user_input.gender}
Height: {user_input.height}
Weight: {user_input.weight}
Symptoms: {user_input.symptoms}
Lab results: {user_input.lab_results}
Drugs: {user_input.drugs}
Fridge contents: {user_input.fridge_contents}

Output a JSON object with three fields: supplements, foods, suggestions.
"""
    return prompt.strip()

# API endpoint
@app.post("/diagnose/", response_model=RecommendationResponse)
async def diagnose(user_input: UserInput):
    prompt = build_prompt(user_input)

    try:
        logger.info("Generating response from Gemini...")
        
        # Generate content with the new API
        response = model.generate_content(
            prompt,
            generation_config=genai.types.GenerationConfig(
                temperature=0.1,
                top_p=0.8,
                top_k=10,
                max_output_tokens=2048,
            )
        )
        
        response_text = response.text
        logger.debug("Raw Gemini response: %s", response_text)

        # Clean and extract JSON
        cleaned = clean_markdown(response_text)
        json_str = extract_json_block(cleaned)

        try:
            recommendation_json = json.loads(json_str)
        except json.JSONDecodeError:
            logger.warning("JSON parsing failed. Returning raw response.")
            return {"recommendation": {"raw_response": cleaned}}

        return {"recommendation": recommendation_json}

    except Exception as e:
        logger.exception("Failed to process diagnosis")
        raise HTTPException(status_code=500, detail="Internal server error while processing diagnosis.")
