import type { ProcedureStep } from "@/types";

export const procedureSteps: ProcedureStep[] = [
  {
    id: 1,
    step: 1,
    title: "Request",
    title_italian: "Richiesta",
    description: "Tour Directors can call or text us, or submit the booking form at least one day before arrival. Please provide your name, tour code, hotel, and arrival date.",
    description_italian: "I Tour Director possono chiamarci, inviarci un messaggio oppure compilare il modulo di prenotazione almeno un giorno prima dell'arrivo. È necessario indicare nome, codice del tour, hotel e data di arrivo.",
    icon: "Phone",
  },
  {
    id: 2,
    step: 2,
    title: "Collection",
    title_italian: "Ritiro",
    description: "We arrange a laundry bag for collection at your hotel during check-in. Please write your name and room number clearly. Delicate items should be separated.",
    description_italian: "Organizziamo il ritiro del sacco della lavanderia presso il tuo hotel durante il check-in. Scrivi chiaramente il tuo nome e il numero della camera. I capi delicati devono essere separati.",
    icon: "ShoppingBag",
  },
  {
    id: 3,
    step: 3,
    title: "Processing & Bill",
    title_italian: "Lavaggio e fatturazione",
    description: "Your laundry is professionally washed, dried, and folded. Laundry is returned by 9 PM or earlier before departure morning, with an itemized bill for Tour Directors.",
    description_italian: "Il tuo bucato viene lavato, asciugato e piegato professionalmente. La riconsegna avviene entro le 21:00 o prima, se la partenza è prevista la mattina seguente, con una fattura dettagliata per i Tour Director.",
    icon: "Waves",
  },
  {
    id: 4,
    step: 4,
    title: "Delivery",
    title_italian: "Consegna",
    description: "Your laundry is returned clean, fresh, and neatly folded, ready to wear for the next leg of your journey.",
    description_italian: "Il tuo bucato viene riconsegnato pulito, fresco e piegato con cura, pronto da indossare per la prossima tappa del tuo viaggio.",
    icon: "CheckCircle",
  },
];
