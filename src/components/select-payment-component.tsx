"use client";

import { CheckCircle2, CreditCard } from "lucide-react";
import { useEffect, useState } from "react";
import { RenderElementLocale } from "@/helper/render-element-locale";
import { useLocale } from "@/hooks/use-locale";
import { PaymentMethodsType } from "@/lib/types/checkout";
import SelectCard from "@/app/[locale]/(website)/checkout/_components/select-card";

interface PaymentMethodSelectorProps {
  paymentMethods: PaymentMethodsType[];
  selectedPaymentMethodId: number;
  onPaymentMethodChange: (id: number) => void;
  onGatewayChange: (gateway: string) => void;
  selectedGateway?: string;
}

export default function PaymentMethodSelector({
  paymentMethods,
  selectedPaymentMethodId,
  onPaymentMethodChange,
  onGatewayChange,
  selectedGateway: externalGateway,
}: PaymentMethodSelectorProps) {
  const locale = useLocale();

  const [internalGateway, setInternalGateway] = useState<string>(
    externalGateway ?? "",
  );

  const selectedGateway =
    externalGateway !== undefined ? externalGateway : internalGateway;

  useEffect(() => {
    const selectedMethod = paymentMethods.find(
      (m) => m.id === selectedPaymentMethodId,
    );

    if (selectedMethod && selectedMethod.payment_gateway.length > 0) {
      const firstGateway = selectedMethod.payment_gateway[0].gateway;
      setInternalGateway(firstGateway);
      onGatewayChange(firstGateway);
    } else {
      setInternalGateway("");
      onGatewayChange("");
    }
  }, [selectedPaymentMethodId, paymentMethods]);

  const handleGatewaySelect = (gateway: string) => {
    setInternalGateway(gateway);
    onGatewayChange(gateway);
  };

  return (
    <div className="flex flex-col gap-2">
      {paymentMethods.map((method, index) => (
        <div key={index} className="flex flex-col gap-2">
          <SelectCard
            selected={selectedPaymentMethodId === method.id}
            onClick={() => onPaymentMethodChange(method.id)}
          >
            <div className="flex items-center gap-3 flex-1">
              <div
                className={`p-2 rounded-lg shrink-0 transition-colors duration-200 ${
                  selectedPaymentMethodId === method.id
                    ? "bg-[var(--main-color)] text-white"
                    : "bg-neutral-200 text-neutral-500"
                }`}
              >
                <CreditCard size={14} />
              </div>
              <span className="text-sm font-semibold text-neutral-700">
                {RenderElementLocale("name", locale, method)}
              </span>
            </div>
            {selectedPaymentMethodId === method.id && (
              <CheckCircle2
                size={16}
                className="shrink-0"
                style={{ color: "var(--main-color)" }}
              />
            )}
          </SelectCard>

          {selectedPaymentMethodId === method.id &&
            method.payment_gateway.length > 0 && (
              <div className="ms-4 flex flex-col gap-2">
                {method.payment_gateway.map((gw) => (
                  <SelectCard
                    key={gw.id}
                    selected={selectedGateway === gw.gateway}
                    onClick={() => handleGatewaySelect(gw.gateway)}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div
                        className={`p-2 rounded-lg shrink-0 transition-colors duration-200 ${
                          selectedGateway === gw.gateway
                            ? "bg-[var(--main-color)] text-white"
                            : "bg-neutral-200 text-neutral-500"
                        }`}
                      >
                        <CreditCard size={14} />
                      </div>
                      <span className="text-sm font-semibold text-neutral-700">
                        {RenderElementLocale("name", locale, gw)}
                      </span>
                    </div>
                    {selectedGateway === gw.gateway && (
                      <CheckCircle2
                        size={16}
                        className="shrink-0"
                        style={{ color: "var(--main-color)" }}
                      />
                    )}
                  </SelectCard>
                ))}
              </div>
            )}
        </div>
      ))}
    </div>
  );
}