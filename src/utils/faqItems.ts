export interface FaqItemType {
  question: string
  answer: string
}

export const faqItems: FaqItemType[] = [
  {
    question: "How do I apply for a scholarship?",
    answer: "Select a scholarship, check the requirements, and follow the application link to submit your details."
  },
  {
    question: "What documents are usually required?",
    answer: "Commonly required documents include academic transcripts, letters of recommendation, a personal statement or essay, proof of financial need, and standardized test scores."
  },
  {
    question: "Can I apply for multiple scholarships at the same time?",
    answer: "Yes, you can apply for multiple scholarships simultaneously. We encourage students to apply to as many programs as they are eligible for to maximize their funding opportunities."
  },
  {
    question: "Are scholarships available for international students?",
    answer: "Absolutely. Many scholarships on our platform are specifically designed for international students, while others are globally open to all nationalities. Be sure to check the eligibility requirements on each listing."
  },
  {
    question: "How can I stay updated on new scholarships?",
    answer: "The best way to stay updated is by subscribing to our newsletter and enabling notifications in your profile. We send weekly roundups of the newest scholarship opportunities matching your field."
  },
  {
    question: "What costs does a scholarship usually cover?",
    answer: "Coverage depends entirely on the program. Some offer fully funded packages covering full tuition, accommodation, travel, and a monthly stipend, while others provide partial tuition coverage or a one-off award."
  }
]
