import "./sports.css";

const sportsData = {
  EN: {
    headline:
      "India Clinches Series Victory with a Dominant Performance in Final Match",
    context:
      "The Indian cricket team delivered a strong all-round performance to secure the series win. With excellent batting and disciplined bowling, the team outplayed the opponents.",
  },
  TE: {
    headline:
      "చివరి మ్యాచ్‌లో అద్భుతమైన ప్రదర్శనతో భారత్ సిరీస్‌ను గెలుచుకుంది",
    context:
      "భారత క్రికెట్ జట్టు బ్యాటింగ్, బౌలింగ్ రెండింటిలోనూ అద్భుత ప్రదర్శన చేసి సిరీస్‌ను కైవసం చేసుకుంది. అభిమానులు ఈ విజయాన్ని గర్వంగా జరుపుకున్నారు.",
  },
  HI: {
    headline: "अंतिम मैच में शानदार प्रदर्शन के साथ भारत ने सीरीज जीती",
    context:
      "भारतीय क्रिकेट टीम ने बेहतरीन बल्लेबाजी और अनुशासित गेंदबाजी के साथ सीरीज अपने नाम की। यह जीत भारतीय क्रिकेट के लिए गर्व का क्षण रही.",
  },
};

const Sports = () => {
  const language = "EN";

  const data = sportsData[language];

  return (
    <ul className="sub-list">
      <li className="sub-list-item">
        <h2>{data.headline}</h2>
        <p>{data.context}</p>
      </li>
    </ul>
  );
};

export default Sports;
