'use client'

import { useState } from 'react'

type ProgressBarProps = {
  percentage: number
}

const ProgressBar = ({ percentage }: ProgressBarProps) => {
  return (
    <div className="w-80 h-3 bg-gray-700 rounded-full overflow-hidden">
      <div 
        className="h-full bg-accent rounded-full progress-bar-animation"
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}

type NotifyButtonProps = {
  onClick: () => void
}

const NotifyButton = ({ onClick }: NotifyButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="mt-8 px-6 py-3 bg-gradient-to-r from-purple to-cyan rounded-full text-white font-bold text-lg button-hover focus:outline-none focus:ring-4 focus:ring-purple/50"
      aria-label="Notify me when the site launches"
    >
      Notify Me
    </button>
  )
}

type FooterProps = {
  email: string
  website: string
}

const Footer = ({ email, website }: FooterProps) => {
  return (
    <footer className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-center text-sm text-gray-400">
      <a 
        href={`mailto:${email}`}
        className="hover:text-white transition-colors"
        aria-label="Contact us via email"
      >
        {email}
      </a>
      
      <a 
        href={website}
        className="hover:text-white transition-colors"
        aria-label="Visit our website"
      >
        {website}
      </a>
      
      <div className="flex space-x-4">
        <a 
          href="#"
          className="hover:text-white transition-colors"
          aria-label="Follow us on Twitter"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
          </svg>
        </a>
        <a 
          href="#"
          className="hover:text-white transition-colors"
          aria-label="Follow us on Instagram"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.418-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.928.875 1.418 2.026 1.418 3.323s-.49 2.448-1.418 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.928-.875-1.418-2.026-1.418-3.323s.49-2.448 1.418-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.928.875 1.418 2.026 1.418 3.323s-.49 2.448-1.418 3.323z"/>
          </svg>
        </a>
      </div>
    </footer>
  )
}

const SplashPage = () => {
  const [isLoading, setIsLoading] = useState(false)

  const handleNotifyClick = () => {
    setIsLoading(true)
    // Simulate form submission or redirect to signup page
    setTimeout(() => {
      window.location.href = '/signup'
    }, 500)
  }

  return (
    <div className="min-h-screen bg-primary flex flex-col items-center justify-center relative">
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-softPurple text-sm font-light tracking-widest uppercase">
            We're Still Cooking in the Kitchen
          </h2>
          
          <h1 className="text-5xl md:text-6xl font-bold font-orbitron">
            COMING SOON
          </h1>
        </div>

        <div className="space-y-4">
          <ProgressBar percentage={91} />
          <p className="text-gray-300 text-sm">91%</p>
        </div>

        <NotifyButton onClick={handleNotifyClick} />
      </div>

      <Footer 
        email="hello@streamertips.com"
        website="streamertips.com"
      />
    </div>
  )
}

export default SplashPage 