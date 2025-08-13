"use client"

import { useState, useEffect } from "react"
import { Bot } from "lucide-react"

const phrases = [
  "with powerful strategy insights.",
  "using Porter's 5 Forces analysis.",
  "through tailored business strategies.",
  "and attract investors with ease.",
  "from concept to pitch-ready.",
]

export default function TypewriterChatbot() {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex]
    let currentIndex = 0

    const typeInterval = setInterval(() => {
      if (currentIndex <= currentPhrase.length) {
        setDisplayedText(currentPhrase.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(typeInterval)
        setIsTyping(false)

        // Wait 2 seconds before starting to delete
        setTimeout(() => {
          setIsTyping(true)
          const deleteInterval = setInterval(() => {
            setDisplayedText((prev) => {
              if (prev.length > 0) {
                return prev.slice(0, -1)
              } else {
                clearInterval(deleteInterval)
                // Move to next phrase
                setTimeout(() => {
                  setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length)
                }, 500)
                return ""
              }
            })
          }, 50)
        }, 2000)
      }
    }, 100)

    return () => clearInterval(typeInterval)
  }, [currentPhraseIndex])

  return (
    <div className="w-96 h-20">
      <div className="bg-white rounded-2xl p-4 shadow-lg h-full flex items-center">
        <div className="flex items-start gap-3 w-full">
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
            <Bot className="h-4 w-4 text-gray-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-gray-800 text-sm leading-relaxed">
              <span className="font-medium">Unlock your fintech potential </span>
              <span className="text-gray-700">{displayedText}</span>
              <span className={`inline-block w-0.5 h-4 bg-gray-800 ml-1 ${isTyping ? "animate-pulse" : ""}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
