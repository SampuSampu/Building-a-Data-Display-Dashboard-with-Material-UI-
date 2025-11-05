import { Accordion, AccordionSummary, AccordionDetails, Typography, Box } from '@mui/material';
import { ExpandMore, Help, QuestionAnswer, School, Computer } from '@mui/icons-material';

const FAQAccordion = () => {
  const faqs = [
    {
      question: "How do I access my student portal?",
      answer: "You can access the student portal through the university website using your student ID and password. If you forgot your password, use the 'Forgot Password' link on the login page.",
      icon: <School color="primary" />
    },
    {
      question: "What are the technical requirements for online classes?",
      answer: "You'll need a stable internet connection, a webcam, microphone, and a modern browser (Chrome, Firefox, or Edge). Minimum recommended specs: 8GB RAM, dual-core processor.",
      icon: <Computer color="secondary" />
    },
    {
      question: "How can I contact IT support?",
      answer: "IT support is available Monday-Friday, 8AM-5PM. Email: itsupport@university.edu | Phone: (555) 123-4567 | Visit the IT office in Building A, Room 101.",
      icon: <Help color="primary" />
    },
    {
      question: "Where can I find course materials and assignments?",
      answer: "All course materials, assignments, and deadlines are available on the Learning Management System (LMS). Log in with your student credentials to access your courses.",
      icon: <QuestionAnswer color="secondary" />
    },
  ];

  return (
    <Box sx={{ maxWidth: 800, margin: 'auto' }}>
      {faqs.map((faq, index) => (
        <Accordion key={index} sx={{ mb: 1 }}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls={`panel${index}-content`}
            id={`panel${index}-header`}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {faq.icon}
              <Typography variant="h6" component="span">
                {faq.question}
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Typography color="text.secondary">
              {faq.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default FAQAccordion;