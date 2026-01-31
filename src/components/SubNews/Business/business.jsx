import "./business.css";

const businessData = {
  EN: {
    headline: "Indian Startups Increase Hiring for Freshers in 2026",
    context:
      "Several Indian startups have announced hiring plans focused on fresh graduates and entry-level roles due to growth in digital and AI-based services.",
  },
  TE: {
    headline: "2026లో ఫ్రెషర్ల నియామకాలను పెంచుతున్న భారత స్టార్టప్‌లు",
    context:
      "డిజిటల్ మరియు AI సేవల పెరుగుదల కారణంగా అనేక భారత స్టార్టప్‌లు ఫ్రెష్ గ్రాడ్యుయేట్స్ కోసం కొత్త ఉద్యోగాలను ప్రకటించాయి.",
  },
  HI: {
    headline: "2026 में फ्रेशर्स की भर्ती बढ़ा रहे हैं भारतीय स्टार्टअप्स",
    context:
      "डिजिटल और AI आधारित सेवाओं के विस्तार के कारण कई भारतीय स्टार्टअप्स ने फ्रेश ग्रेजुएट्स के लिए नई भर्तियों की घोषणा की है.",
  },
};

const Business = () => {
  const language = "EN";

  const data = businessData[language];

  return (
    <ul className="sub-list">
      <li className="sub-list-item">
        <h2>{data.headline}</h2>
        <p>{data.context}</p>
      </li>
    </ul>
  );
};

export default Business;
