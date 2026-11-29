import { LegalPageLayout } from "@/components/layout/legal-page-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Оплата заказов — ZAPTUT.PRO",
  description: "Правила и способы оплаты автозапчастей на платформе ZAPTUT.PRO.",
  alternates: { canonical: "/payment-info" },
};

export default function PaymentInfoPage() {
  return (
    <LegalPageLayout
      title="Оплата и финансовые расчеты"
      subtitle="Условия выставления счетов, способы оплаты и порядок подтверждения"
    >
      <section className="space-y-4">
        <h2 className="text-base font-bold uppercase text-[#f1f0eb]">1. Порядок расчетов</h2>
        <p>
          Все расчеты на платформе ZAPTUT.PRO осуществляются в российских рублях (RUB). Для деталей с зарубежных складов (Польша, Беларусь) сумма автоматически конвертируется по утвержденному внутреннему курсу с учетом логистических расходов и таможенных сборов.
        </p>

        <h2 className="mt-8 text-base font-bold uppercase text-[#f1f0eb]">2. Доступные способы оплаты</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Банковский перевод по счету:</strong> менеджер формирует официальный счет с QR-кодом для оплаты через мобильное приложение любого банка РФ.</li>
          <li><strong>Система быстрых платежей (СБП):</strong> быстрое зачисление оплаты по номеру телефона или QR-коду со счетов российских банков.</li>
          <li><strong>Безналичный расчет для юридических лиц:</strong> выставление счетов на организацию с предоставлением полного пакета закрывающих документов (УПД).</li>
        </ul>

        <h2 className="mt-8 text-base font-bold uppercase text-[#f1f0eb]">3. Фиксация оплаты и безопасность</h2>
        <p>
          Статус заказа меняется на <strong>«Оплачен» (PAID)</strong> исключительно после фактического зачисления денежных средств на расчетный счет или подтверждения оператором платежного шлюза.
        </p>
        <p>
          Покупателю в личном кабинете доступна функция «Сообщить об оплате», позволяющая прикрепить комментарий для ускорения сверки банковской выписки.
        </p>
      </section>
    </LegalPageLayout>
  );
}
