import Business from "../SubNews/Business/business";
import Sports from "../SubNews/Sports/sports";
import "./bannerNews.css";

const trending = {
  EN: {
    headline:
      "AI Tools Like ChatGPT Are Rapidly Changing How Students and Developers Work",
    context:
      "Artificial Intelligence tools are becoming part of daily life for students and professionals. From writing code to preparing for exams, AI-powered platforms are helping users save time and improve productivity.",
  },
  TE: {
    headline:
      "ChatGPT వంటి AI టూల్స్ విద్యార్థులు మరియు డెవలపర్లు పనిచేసే విధానాన్ని వేగంగా మార్చుతున్నాయి",
    context:
      "కృత్రిమ మేధస్సు ఆధారిత టూల్స్ విద్యార్థులు మరియు ఉద్యోగుల దైనందిన జీవితంలో భాగమవుతున్నాయి. కోడింగ్ నుంచి పరీక్షల సిద్ధం వరకు ఇవి సమయాన్ని ఆదా చేసి ఉత్పాదకతను పెంచుతున్నాయి.",
  },
  HI: {
    headline:
      "ChatGPT जैसे AI टूल्स छात्रों और डेवलपर्स के काम करने के तरीके को तेजी से बदल रहे हैं",
    context:
      "कृत्रिम बुद्धिमत्ता टूल्स छात्रों और पेशेवरों के दैनिक जीवन का हिस्सा बनते जा रहे हैं। कोडिंग से लेकर परीक्षाओं की तैयारी तक, ये टूल्स समय बचाने और उत्पादकता बढ़ाने में मदद कर रहे हैं.",
  },
};

const BannerNews = () => {
  const language = "EN"; // EN | TE | HI

  const data = trending[language];

  return (
    <div>
      <ul className="trending-list">
        <li className="trending-item">
          <h2>{data.headline}</h2>
          <p>{data.context}</p>
        </li>

        <img
          src="https://pngimg.com/d/ai_PNG4.png"
          alt="robot"
          className="banner-robot"
        />
      </ul>

      <div className="sub-news">
        <Business />
        <Sports />
      </div>
    </div>
  );
};

export default BannerNews;
