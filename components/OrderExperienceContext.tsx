"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import type { OrderDraft } from "@/lib/order";
import type { ServiceType } from "@/lib/pricing";
import { OrderModal } from "@/components/OrderModal";
import { ChatConcierge } from "@/components/ChatConcierge";

interface OrderExperienceContextValue {
  serviceType: ServiceType;
  setServiceType: (serviceType: ServiceType) => void;
  sourceLang: string;
  targetLang: string;
  isOrderHighlighted: boolean;
  openOrder: (draft?: Partial<OrderDraft>) => void;
  orderServiceType: (type: ServiceType) => void;
  selectLanguage: (src: string, tgt?: string) => void;
}

const OrderExperienceContext = createContext<OrderExperienceContextValue | null>(null);

export function useOrderModalOptional(): OrderExperienceContextValue | null {
  return useContext(OrderExperienceContext);
}

interface OrderExperienceProviderProps {
  children: React.ReactNode;
  defaultDraft?: Partial<OrderDraft>;
}

export const OrderExperienceProvider: React.FC<OrderExperienceProviderProps> = ({
  children,
  defaultDraft,
}) => {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState<Partial<OrderDraft> | null>(null);
  const [serviceType, setServiceType] = useState<ServiceType>(defaultDraft?.serviceType ?? "certified");
  const [sourceLang, setSourceLang] = useState<string>(defaultDraft?.sourceLang ?? "");
  const [targetLang, setTargetLang] = useState<string>(defaultDraft?.targetLang ?? "English");
  const [isOrderHighlighted, setIsOrderHighlighted] = useState(false);

  const openOrder = useCallback(
    (data?: Partial<OrderDraft>) => {
      setModalInitialData({
        ...defaultDraft,
        serviceType,
        sourceLang,
        targetLang,
        ...data,
      });
      setIsOrderModalOpen(true);
    },
    [defaultDraft, serviceType, sourceLang, targetLang]
  );

  const selectLanguage = useCallback((src: string, tgt = "English") => {
    setSourceLang(src);
    setTargetLang(tgt);
    setIsOrderHighlighted(true);
    const orderElem = document.getElementById("order");
    if (orderElem) {
      orderElem.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setTimeout(() => {
      setIsOrderHighlighted(false);
    }, 2200);
  }, []);

  const orderServiceType = useCallback(
    (type: ServiceType) => {
      setServiceType(type);
      setModalInitialData({
        ...defaultDraft,
        serviceType: type,
        sourceLang,
        targetLang,
      });
      setIsOrderModalOpen(true);
    },
    [defaultDraft, sourceLang, targetLang]
  );

  return (
    <OrderExperienceContext.Provider
      value={{
        serviceType,
        setServiceType,
        sourceLang,
        targetLang,
        isOrderHighlighted,
        openOrder,
        orderServiceType,
        selectLanguage,
      }}
    >
      {children}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        initialData={modalInitialData}
      />
      <ChatConcierge
        onOpenOrder={openOrder}
        onSelectLanguage={selectLanguage}
      />
    </OrderExperienceContext.Provider>
  );
};
