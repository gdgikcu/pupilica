import React from "react";
import { Header } from "@/components/layout/Header";
import { BMICalculatorExample } from "@/components/examples/BMICalculatorExample";

const BMI: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header title="BMI Hesaplayıcı" />

      <main className="container max-w-screen-md mx-auto px-4 py-6 pb-[72px]">
        <div className="max-w-md mx-auto">
          <BMICalculatorExample />
        </div>

        {/* Information section */}
        <div className="mt-8 space-y-4 text-sm text-muted-foreground">
          <div className="bg-secondary/20 rounded-lg p-4">
            <h3 className="font-medium text-foreground mb-2">
              BMI Kategorileri
            </h3>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Zayıf:</span>
                <span>&lt; 18.5</span>
              </div>
              <div className="flex justify-between">
                <span>Normal:</span>
                <span>18.5 - 24.9</span>
              </div>
              <div className="flex justify-between">
                <span>Fazla kilolu:</span>
                <span>25.0 - 29.9</span>
              </div>
              <div className="flex justify-between">
                <span>Obez:</span>
                <span>&gt;= 30.0</span>
              </div>
            </div>
          </div>

          <p className="text-center text-xs">
            Bu hesaplama yalnızca genel bir göstergedir. Sağlıkla ilgili
            kararlar için mutlaka doktorunuza danışın.
          </p>
        </div>
      </main>
    </div>
  );
};

export default BMI;
