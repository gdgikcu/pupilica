# saglik-sepeti
=======
# 🏥 Health Coach FastAPI Application

## 📋 Project Overview

Health Coach is a comprehensive FastAPI application that provides personalized health recommendations by fetching nutrition and drug information from real data sources.

## 🎯 Purpose

- **Real Data Sources**: Data fetching from reliable APIs like USDA, FDA, DrugBank, Nutritionix
- **Multi-Agent System**: Comprehensive health analysis with specialized AI agents
- **GraphRAG Technology**: Knowledge graph-based intelligent queries
- **Security-Focused**: Drug-food interactions and security controls

## 🚀 Quick Start

### Windows
```bash
# 1. Create virtual environment
python -m venv .venv

# 2. Activate virtual environment
.venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Start server
start_server.bat
```

### Mac/Linux
```bash
# 1. Create virtual environment
python -m venv .venv

# 2. Activate virtual environment
source .venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Start server
python start_server.py
```

## 🌐 Access URLs

- **Main Page**: http://127.0.0.1:8000
- **API Documentation**: http://127.0.0.1:8000/docs
- **Alternative Documentation**: http://127.0.0.1:8000/redoc

## 📊 API Endpoint'leri

### 🍎 Beslenme Analizi
- `GET /api/food/nutrition/{food_name}` - Gıda beslenme bilgileri
- `POST /api/nutrition/analyze` - Beslenme planı analizi

### 💊 İlaç Etkileşimleri
- `GET /api/drug/interactions/{drug_name}` - İlaç etkileşim bilgileri
- `POST /api/medical/check-interactions` - Gelişmiş etkileşim kontrolü

### 🛡️ Güvenlik
- `GET /api/food/safety/{food_name}` - Gıda güvenlik bilgileri
- `POST /api/safety/check` - Güvenlik kontrolü

### 🧠 GraphRAG
- `GET /api/graph/query` - Bilgi grafiği sorguları

### 👤 Profil Analizi
- `POST /api/profile/analyze` - Kullanıcı profil analizi

## 🔧 Teknoloji Stack

### Backend
- **FastAPI**: Modern web framework
- **Uvicorn**: ASGI server
- **Pydantic**: Veri validasyonu

### Veri Kaynakları
- **USDA Food Database**: Gıda beslenme verileri
- **FDA Open Data**: İlaç etkileşimleri ve gıda güvenliği
- **DrugBank**: İlaç bilgileri ve etkileşimleri
- **Nutritionix**: Beslenme analizi

### AI ve ML
- **Google Gemini AI**: Intent routing
- **GraphRAG**: Bilgi grafiği tabanlı arama
- **NetworkX**: Graph veri yapıları

### Veritabanı ve Cache
- **PostgreSQL**: Kalıcı veri depolama
- **Redis**: In-memory cache
- **MinIO**: Object storage

## 📁 Proje Yapısı

```
Health Coach/
├── main.py                 # Ana giriş noktası
├── orchestrator.py         # FastAPI uygulaması ve endpoint'ler
├── requirements.txt        # Python bağımlılıkları
├── start_server.bat        # Windows başlatma scripti
├── start_server.py         # Mac/Linux başlatma scripti
├── functions/              # AI Agent'ları
│   ├── data_sources.py     # Gerçek veri kaynakları
│   ├── medical.py          # Tıbbi analiz ve etkileşim kontrolü
│   ├── nutrition.py        # Beslenme analizi ve planlama
│   ├── profile.py          # Kullanıcı profil analizi
│   ├── recipe.py           # Tarif önerileri
│   ├── vision.py           # Görüntü analizi
│   ├── emotion_voice.py    # Ses ve duygu analizi
│   ├── digital_twin.py     # Dijital ikiz simülasyonu
│   ├── safety.py           # Güvenlik kontrolleri
│   └── graph_rag.py        # GraphRAG sorguları
├── graph/                  # Bilgi grafiği
│   └── knowledge_graph.py  # GraphRAG implementasyonu
└── infra/                  # Altyapı
    └── clients.py          # Veritabanı ve cache bağlantıları
```

## 🔐 Environment Variables

```bash
# API Anahtarları (Opsiyonel)
GEMINI_API_KEY=your_gemini_api_key
USDA_API_KEY=your_usda_api_key
NUTRITIONIX_APP_ID=your_nutritionix_app_id
NUTRITIONIX_API_KEY=your_nutritionix_api_key

# Veritabanı Bağlantıları (Opsiyonel)
POSTGRES_DSN=postgresql://user:password@localhost/healthcoach
REDIS_URL=redis://localhost:6379
MINIO_ENDPOINT=localhost:9000
OBJECT_BUCKET=healthcoach
```

## 🧪 Test Etme

```bash
# Sunucuyu başlat
python -c "import uvicorn; uvicorn.run('main:app', host='127.0.0.1', port=8000)"

# Test istekleri
curl http://127.0.0.1:8000/api/food/nutrition/chicken
curl http://127.0.0.1:8000/api/drug/interactions/aspirin
curl "http://127.0.0.1:8000/api/graph/query?query=aspirin%20interactions"
```

## 📈 Özellikler

### ✅ Gerçek Veri Entegrasyonu
- USDA Food Database'den gıda beslenme verileri
- FDA Open Data'dan ilaç etkileşimleri
- DrugBank'dan ilaç bilgileri
- Nutritionix'den beslenme analizi

### ✅ AI Agent Sistemi
- **Profile Agent**: Kullanıcı profil analizi
- **Nutrition Agent**: Beslenme planlama
- **Medical Agent**: İlaç etkileşim kontrolü
- **Recipe Agent**: Tarif önerileri
- **Vision Agent**: Görüntü analizi
- **Emotion Agent**: Ses ve duygu analizi
- **Digital Twin Agent**: Sağlık simülasyonu
- **Safety Agent**: Güvenlik kontrolleri
- **GraphRAG Agent**: Akıllı sorgular

### ✅ Güvenlik ve Performans
- API rate limiting
- Veri cache'leme
- Error handling ve fallback
- Güvenli veri sanitization

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 📞 İletişim

- **Proje**: Health Coach FastAPI
- **Versiyon**: 1.0.0
- **Geliştirici**: AI Assistant

## 🔄 Güncellemeler

### v1.0.0 (2024-01-01)
- ✅ Gerçek veri kaynakları entegrasyonu
- ✅ Çoklu AI agent sistemi
- ✅ GraphRAG teknolojisi
- ✅ Kapsamlı API endpoint'leri
- ✅ Güvenlik ve performans optimizasyonları
>>>>>>> b237257 (Initial commit: Health Coach FastAPI Application with comprehensive documentation)
