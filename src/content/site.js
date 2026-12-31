// All website copy lives here.
import { localise, onLang } from '../lib/lang'

// FILL THESE IN with the doctor's real figures (digits only, e.g. '12' and '5,000').
const YEARS_OF_EXPERIENCE = '__'
const PATIENTS_TREATED = '__'

const english = {
  "posts": [
    {
      "slug": "10-questions-to-ask-at-your-first-consultation",
      "image": "69b28e43507dbedc3b3c3e50_Mask_group_2x.png",
      "date": "December 30, 2026",
      "title": "10 Questions to Ask at Your First Consultation"
    },
    {
      "slug": "warning-signs-that-need-a-hospital-not-a-wait",
      "image": "69b28dcf4a4da70e096e2150_Mask_group.png",
      "date": "December 30, 2026",
      "title": "Warning Signs That Need a Hospital, Not a Wait"
    },
    {
      "slug": "how-to-keep-a-simple-symptom-diary",
      "image": "69b28d954a525b065293e321_Mask_group_1_-p-500.png",
      "date": "December 30, 2026",
      "title": "How to Keep a Simple Symptom Diary"
    },
    {
      "slug": "what-to-bring-to-your-appointment",
      "image": "69b28c30534625d1beaf5b87_Mask_group_2_-p-800.png",
      "date": "December 30, 2026",
      "title": "What to Bring to Your Appointment"
    },
    {
      "slug": "better-sleep-everyday-habits-that-help",
      "image": "69b28bc6a13b402e7fb1af99_Mask_group_3_.png",
      "date": "December 30, 2026",
      "title": "Better Sleep: Everyday Habits That Help"
    },
    {
      "slug": "talking-to-your-doctors-about-all-your-medicines",
      "image": "69b28b60a18269a33de56276_Mask_group_4_-p-800.png",
      "date": "December 30, 2026",
      "title": "Talking to Your Doctors About All Your Medicines"
    },
    {
      "slug": "healthy-eating-for-a-busy-week",
      "image": "69b28b1c968bbdb9f51e016b_Mask_group_5_.png",
      "date": "December 30, 2026",
      "title": "Healthy Eating for a Busy Week"
    },
    {
      "slug": "when-to-ask-for-a-blood-test-or-specialist",
      "image": "69b28af195aa233eda04e923_Mask_group_6_-p-800.png",
      "date": "December 30, 2026",
      "title": "When to Ask for a Blood Test or Specialist"
    },
    {
      "slug": "caring-for-your-skin-through-the-seasons",
      "image": "69b28a73c47189dc58e7d73b_Mask_group_7_-p-800.png",
      "date": "December 30, 2026",
      "title": "Caring for Your Skin Through the Seasons"
    }
  ],
  "homePosts": [
    "10-questions-to-ask-at-your-first-consultation",
    "warning-signs-that-need-a-hospital-not-a-wait",
    "how-to-keep-a-simple-symptom-diary"
  ],
  "heroes": {
    "about": {
      "title": "About Us",
      "text": "A homeopathic practice built on listening."
    },
    "blogs": {
      "title": "Health Reading",
      "text": "Plain advice on daily habits and on getting the most from your visits."
    },
    "contact": {
      "title": "Contact Us",
      "text": "Questions or bookings, we are glad to hear from you."
    },
    "services": {
      "title": "Our Services",
      "text": "See how we can help, and book a time that suits you."
    }
  },
  "headings": {
    "home": {
      "title": "Our Services",
      "text": "Consultations built around you, your history and your daily life."
    },
    "trustUs": {
      "title": "Why Patients Visit Us",
      "text": "Clear talk, patient listening and honest advice."
    },
    "testimonials": {
      "title": "What Our Patients Say",
      "text": "Shared by patients, with their permission."
    },
    "blogs": {
      "title": "Health Reading",
      "text": "Plain advice on daily habits and on getting the most from your visits."
    }
  },
  "bookButton": "Book a consultation",
  "marquee": {
    "label": "Book your consultation today",
    "aboutBack": [
      "Listening first",
      "Care made personal"
    ]
  },
  "services": [
    {
      "num": "01",
      "title": "General Consultation",
      "text": "A first visit to discuss your symptoms, medical history and current medicines.",
      "icon": "69afe9608a871489bfc425ac_Simplification_3_.svg"
    },
    {
      "num": "02",
      "title": "Follow-up Visits",
      "text": "Regular reviews to track how you feel and adjust the plan when needed.",
      "icon": "69afe9608a871489bfc425ac_Simplification_3_.svg"
    },
    {
      "num": "03",
      "title": "Children’s Consultation",
      "text": "Gentle, unhurried visits for children, alongside care from their paediatrician.",
      "icon": "69afe9608a871489bfc425ac_Simplification_3_.svg"
    },
    {
      "num": "04",
      "title": "Women’s Health",
      "text": "A private space to discuss everyday concerns, with referral when tests or specialist care are needed.",
      "icon": "69b0f86ee20b3d6bbaf5de2b_Simplification_7_.svg"
    },
    {
      "num": "05",
      "title": "Skin and Allergy Concerns",
      "text": "Discussion of long-standing skin or allergy complaints and possible triggers.",
      "icon": "69afe9608a871489bfc425ac_Simplification_3_.svg"
    },
    {
      "num": "06",
      "title": "Lifestyle Guidance",
      "text": "Practical talk about sleep, food, stress and daily routine.",
      "icon": "69afe9608a871489bfc425ac_Simplification_3_.svg"
    }
  ],
  "faq": {
    "home": [
      {
        "question": "1. Do I need an appointment?",
        "answer": "Yes, please book ahead so we can give you enough time."
      },
      {
        "question": "2. What are your consultation hours?",
        "answer": "Hours can change, so please call +880 1711-020477 to confirm before you visit."
      },
      {
        "question": "3. Do you offer online consultations?",
        "answer": "Call +880 1711-020477 to ask. Some problems need an in-person examination."
      },
      {
        "question": "4. What should I bring?",
        "answer": "Previous prescriptions, test reports and a list of medicines you take now."
      },
      {
        "question": "5. Should I stop my current medicines?",
        "answer": "No. Do not stop or change prescribed medicine without talking to the doctor who prescribed it."
      }
    ],
    "contact": [
      {
        "question": "1. How do I book?",
        "answer": "Call +880 1711-020477, send the form, or visit the chamber at Chondipul Point."
      },
      {
        "question": "2. Do you treat emergencies?",
        "answer": "No. For chest pain, trouble breathing, heavy bleeding or any emergency, go to the nearest hospital."
      },
      {
        "question": "3. Can I consult online?",
        "answer": "Please call +880 1711-020477 to ask. We will tell you if you need to be seen in person."
      },
      {
        "question": "4. Who will I see?",
        "answer": "Dr. Md. Kamrul Islam, homeopathic consultant. You are welcome to ask about qualifications during your visit."
      },
      {
        "question": "5. What is the fee?",
        "answer": "Please call +880 1711-020477 for the current consultation fee."
      }
    ]
  },
  "stats": [
    {
      "n": `${YEARS_OF_EXPERIENCE}+`,
      "t": "Years of experience"
    },
    {
      "n": `${PATIENTS_TREATED}+`,
      "t": "Patients treated"
    },
    {
      "n": "6",
      "t": "Areas of consultation"
    }
  ],
  "testimonials": [
    {
      "image": "69b235f8a7022283797e904a_Mask_group_7_.avif",
      "quote": "[Real patient review]",
      "name": "[Name or initials]",
      "role": "Patient"
    },
    {
      "image": "69b235ddd5bf1b81446978e0_Mask_group_8_.avif",
      "quote": "[Real patient review]",
      "name": "[Name or initials]",
      "role": "Patient"
    },
    {
      "image": "69b1438ffa6eaf4dcdf48987_Mask_group_9_.avif",
      "quote": "[Real patient review]",
      "name": "[Name or initials]",
      "role": "Patient"
    }
  ],
  "footer": {
    "fromTitle": "Get clinic news and health reading",
    "successMessageFooter": "Thank you! Your submission has been received!",
    "errorMessage3": "Oops! Something went wrong while submitting the form.",
    "footerHeading": "Menus",
    "footerLink": "Home",
    "footerLink2": "About",
    "footerLink3": "Services",
    "footerLink4": "Contact",
    "footerLink5": "Blogs",
    "footerHeading2": "Social Media",
    "footerLink6": "Instagram",
    "footerLink7": "LinkedIn",
    "footerLink8": "Facebook",
    "footerLink9": "Twitter X",
    "footerLink10": "Pinterest",
    "footerContactTitle": "Call for support",
    "footerContactLink": "+880 1711-020477",
    "footerContactTitle2": "Email Us",
    "footerContactLink2": "drkamrulshcare@gmail.com",
    "footerContactTitle3": "Visit Us",
    "footerContactLink3": [
      "Shopna Ambia Mansion (2nd floor),",
      "Chondipul Point, South Surma, Sylhet"
    ],
    "copyrightText": "© 2026 Dr. Kamrul's Homeopathic Care. Information on this site is general and does not replace medical advice. In an emergency, go to the nearest hospital.",
    "placeholder": "Enter your email address",
    "href": "tel:+8801711020477",
    "href2": "mailto:drkamrulshcare@gmail.com"
  },
  "navbar": {
    "navText": "Home",
    "navText2": "About",
    "navText3": "Services",
    "navText5": "Blogs",
    "buttonText": "Contact Us",
    "navText6": "Contact"
  },
  "home": {
    "heroHeading": "Homeopathic Care",
    "heroHeading2": "That Starts by Listening",
    "heroSubtext": "One-to-one homeopathic consultations with Dr. Md. Kamrul Islam at Chondipul Point, South Surma, Sylhet.",
    "buttonInnerText": "Book a consultation",
    "aboutHeading": "About Us",
    "marketingText": "Care for the",
    "marketingText2": "whole family",
    "aboutSectionTitle": "We take time to hear your story: your symptoms, history, daily habits and concerns. Your doctor then explains the suggested plan, what it can and cannot do, and when to see another specialist."
  },
  "about": {
    "aboutHeading": "Who we are",
    "bigText": "Dr. Kamrul's Homeopathic Care is the practice of Dr. Md. Kamrul Islam, homeopathic consultant in Sylhet. We offer consultations with clear explanations and respect for the other care you receive.",
    "headingTitle": "Our Mission",
    "subText": "To give every patient time, respect and clear information.",
    "experiencedTitle": "Personal Attention",
    "experiencedSubtext": "Your history guides each visit.",
    "patientText": "1:1",
    "patientSubtext": "personal visits",
    "advancedText": "Careful Records",
    "advancedText2": "for Every",
    "advancedText3": "Follow-up",
    "focusText": "Your health, our focus",
    "smarterText": "Come in with your questions. We will take time to answer them.",
    "leftHeading": "Making Your Visit Simple and Comfortable",
    "subText2": "From booking to follow-up, you will know what happens next.",
    "text": "Bring your reports, tell us your concerns and ask anything.",
    "scheduleText": "Schedule Your Visit",
    "scheduleText2": "Discuss Your Plan",
    "awardText": "Visit our chamber",
    "awardSubtext": "Chondipul Point"
  },
  "contactPage": {
    "leftHeading": "Plan your next visit",
    "subText": "Tell us a little about what you need and we will reply to arrange a time.",
    "contactTextTitle": "Email Us",
    "contactLink": "drkamrulshcare@gmail.com",
    "contactTextTitle2": "Call Us",
    "contactLink2": "+880 1711-020477",
    "getTitle": "Get In Touch",
    "fromSubtext": "Share your details and we will contact you.",
    "successText": "Thank you! Your submission has been received!",
    "faqAnsText": "Cannot find your answer? Email or call us.",
    "href": "mailto:drkamrulshcare@gmail.com",
    "href2": "tel:+8801711020477",
    "placeholder": "First Name",
    "placeholder2": "Last Name",
    "placeholder3": "Email Address",
    "placeholder4": "Phone Number",
    "value": "Book Appointment",
    "careDefault": "Personalized Care",
    "datePlaceholder": "Preferred Date"
  },
  "trustUs": {
    "dateText": "By appointment",
    "timeText": "+880 1711-020477",
    "teamNameGrren": "Dr. Md. Kamrul Islam",
    "jobPositionGreen": "Homeopathic Consultant",
    "careTitle": "Unhurried Visits",
    "cradSubtext": "We give you time to explain what you feel, share your medical history and ask every question you have.",
    "careTitle2": "Follow-up Support",
    "cradSubtext2": "We review how you are doing at follow-up visits, listen to any changes and adjust the plan when it is needed.",
    "careTitle3": "Honest Referrals",
    "cradSubtext3": "If your concern needs tests, a specialist or hospital care, we tell you clearly and help you take that step."
  },
  "promo": {
    "leftHeading": "Care With Time for You",
    "paragraphLarge": "Every visit is planned so you can speak openly and leave knowing the next step.",
    "advancedTitle": YEARS_OF_EXPERIENCE,
    "qualitySubtext": "years of experience",
    "missionText": "Our aim is to give you clear information so you can decide about your care with confidence.",
    "buttonBuleText": "Book a consultation",
    "textBlock2": "Consultation by",
    "textBlock22": "appointment"
  },
  "contactForm": {
    "fromTitleText": "Request an Appointment",
    "fromMidSubtext": "Leave your details and we will contact you to confirm a time.",
    "bottomSuccessMessage": "Thank you! Your submission has been received!",
    "bottomErrorMessage": "Oops! Something went wrong while submitting the form.",
    "placeholder": "Full Name",
    "placeholder2": "Phone or Email",
    "placeholder3": "Preferred Date",
    "value": "Send Request"
  },
  "faqSection": {
    "leftHeading": "Frequently Asked Questions",
    "faqSubText": "Simple answers before your first visit."
  },
  "clinic": {
    "name": "Dr. Kamrul's Homeopathic Care",
    "phone": "+880 1711-020477",
    "email": "drkamrulshcare@gmail.com",
    "address": [
      "Shopna Ambia Mansion (2nd floor),",
      "Chondipul Point, South Surma, Sylhet"
    ]
  }
}

// live binding: importers see the new language on their next render
let content = localise(english)
onLang(() => { content = localise(english) })
export { content as default }
