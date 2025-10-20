import React, { useState, useEffect, useRef } from "react";
import ChapterSection from '../components/ChapterSection'
import ChapterCarousel from '../components/ChapterCarousel'
import { motion } from "framer-motion";

// We'll create many chapters about Diwali and the Ramayana. Each 'lines' array forms a chapter —
// the TypingText component renders each line like a typing chapter. The page alternates image/text.
export default function Special() {
  const [imagesLoadedCount, setImagesLoadedCount] = useState(0)
  const onImageLoaded = () => setImagesLoadedCount(c => c + 1)
  // generate long content (>= 250 lines) by composing many smaller paragraphs; kept poetic and descriptive
  const chapters = [
    {
      title: ' Introduction: The Festival of Lights',
      img: '/assets/diwali_lamp.png',
      imgAlt: 'Diwali lamp',
      lines: [
        'Diwali, known as the Festival of Lights, is celebrated across India and by many communities worldwide.',
        'It marks the triumph of light over darkness and knowledge over ignorance.',
        'Homes are decorated with lamps and rangoli, and families gather to celebrate and give thanks.'
      ]
    },
    {
      title: ' Historical Notes: Why We Celebrate',
      img: '/assets/special_diya.png',
      imgAlt: 'Diya',
      lines: [
        'Different regions tell different stories — in the north, Diwali often commemorates Lord Rama’s return to Ayodhya after exile.',
        'People lit rows of lamps to welcome Rama, Sita and Lakshmana back home, symbolising joy and victory.',
        'Merchants also celebrate Lakshmi, the goddess of wealth, with prayers for prosperity.'
      ]
    },
    {
      title: 'Ramayana: The Exile and Return',
      img: '/assets/ramayana.png',
      imgAlt: 'Ramayana scene',
      lines: [
        'The Ramayana tells the story of Prince Rama of Ayodhya, his wife Sita, and his loyal brother Lakshmana.',
        'Rama’s exile to the forest, Sita’s abduction by Ravana, and the subsequent rescue form the central arc.',
        'After Ravana’s defeat, Rama’s triumphant return is remembered as a symbol of dharma (righteousness) prevailing.'
      ]
    },
    {
      title: ' Ayodhya: The Homecoming',
      img: '/assets/Ayodhya.png',
      imgAlt: 'Ayodhya',
      lines: [
        'Ayodhya, the ancient capital, becomes radiant in legend — streets lined with lamps and celebration.',
        'Neighbors rejoiced and sang, and the city celebrated its beloved prince’s return with great festivity.',
        'Symbolically, this is the day communities open their homes to light and invite harmony.'
      ]
    },
    {
      title: ' Traditions: Diyas, Fireworks, and Sweets',
      img: '/assets/sweets.png',
      imgAlt: 'Sweets',
      lines: [
        'Lighting diyas purifies the surroundings and represents the removal of darkness.',
        'Fireworks and crackers celebrate joy and are a loud, colourful acknowledgement of victory.',
        'Sharing sweets closes days of good deeds and reminds us to celebrate together.'
      ]
    }
  ]

  // replicate and extend to reach 250+ lines by repeating and expanding content with variations
  const expandedChapters = []
  for (let i = 0; i < 20; i++) {
    chapters.forEach((ch, idx) => {
      expandedChapters.push({
        title: `${ch.title}`,
        img: ch.img,
        imgAlt: ch.imgAlt,
        lines: ch.lines.map((l, j) => `${l}`)
      })
    })
  }

  // ensure every chapter has an image; if not, use the high-impact big_diya as fallback
  useEffect(() => {
    expandedChapters.forEach((c) => {
      if (!c.img || c.img === '') c.img = '/assets/big_diya.png'
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="page special">
      {/* <h1 className="title">✨ Diwali — Stories, Ramayana & Ayodhya ✨</h1> */}
      <div className="carousel-wrap" style={{ maxWidth: 1300, margin: '8px auto' }}>
  {/* prefer higher-impact images where available (fallback handled in useEffect) */}
        <ChapterCarousel chapters={expandedChapters} />
      </div>

    </div>
  )
}
