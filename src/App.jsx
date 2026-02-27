import { useState } from 'react'
import logo from './assets/images/logo.svg'
import logoWhite from './assets/images/logo-white.svg'
import tabletImg from './assets/images/tablet.svg'
import bgImg from './assets/images/bg.svg'
import bgDoteImg from './assets/images/bg-dote.svg'
import simpleBookmarking from './assets/images/slide/simple-bokmarking.svg'
import speedySearching from './assets/images/slide/speedy-searching.svg'
import easySharing from './assets/images/slide/easy-sharing.svg'
import chromeImg from './assets/images/browser/chroome.svg'
import firefoxImg from './assets/images/browser/firefox.svg'
import operaImg from './assets/images/browser/opera.svg'
import facebookIcon from './assets/images/social/facebook.svg'
import twitterIcon from './assets/images/social/twitter.svg'

import './App.css'
import './index.css'

const tabs = [
  {
    id: 'simple-bookmarking',
    label: 'Simple Bookmarking',
    img: simpleBookmarking,
    imgW: 536, imgH: 346,
    imgClass: 'w-[536px] h-[346px] mr-[125px]',
    title: 'Bookmark in one click',
    desc: 'Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.',
  },
  {
    id: 'speedy-searching',
    label: 'Speedy Searching',
    img: speedySearching,
    imgW: 468, imgH: 393,
    imgClass: 'w-[468px] h-[393px] mr-[118px]',
    title: 'Intelligent search',
    desc: 'Our powerful search feature will help you find saved sites in no time at all. No need to trawl through all of your bookmarks.',
  },
  {
    id: 'easy-sharing',
    label: 'Easy Sharing',
    img: easySharing,
    imgW: 440, imgH: 380,
    imgClass: 'w-[440px] h-[380px] mr-[145px]',
    title: 'Share your bookmarks',
    desc: 'Easily share your bookmarks and collections with others. Create a shareable link that you can send at the click of a button.',
  },
]

const faqs = [
  { q: 'What is Bookmark?', a: 'Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet. Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet.' },
  { q: 'How can I request a new browser?', a: 'Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet. Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet.' },
  { q: 'Is there a mobile app?', a: 'Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet. Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet.' },
  { q: 'What about other Chromium browsers?', a: 'Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet. Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet.' },
]

function App() {
  const [activeTab, setActiveTab] = useState(0)
  const [openFaq, setOpenFaq] = useState(null)

  const toggleFaq = (i) => setOpenFaq(openFaq === i ? null : i)

  return (
    <div className="font-rubik flex flex-col min-h-screen overflow-x-hidden">

      {/* SITE-HEADER */}
      <header className="py-12">
        <div className="max-w-[1164px] w-full px-[30px] mx-auto flex items-center">
          <a className="flex flex-shrink-0 transition-opacity duration-300 hover:opacity-80 active:opacity-60" href="/">
            <img className="w-[149px] h-[25px] object-cover" src={logo} alt="Bookmark logo" width="149" height="25"/>
          </a>
          <nav className="ml-auto pl-[30px] flex items-center">
            <ul className="flex items-center list-none m-0 mr-12 p-0">
              <li className="mr-11">
                <a className="uppercase text-[#242a45] no-underline text-[13px] leading-[17px] font-medium tracking-[1.5px] transition-colors duration-300 hover:text-[#fa5959] active:opacity-60" href="#">Features</a>
              </li>
              <li className="mr-11">
                <a className="uppercase text-[#242a45] no-underline text-[13px] leading-[17px] font-medium tracking-[1.5px] transition-colors duration-300 hover:text-[#fa5959] active:opacity-60" href="#">Pricing</a>
              </li>
              <li>
                <a className="uppercase text-[#242a45] no-underline text-[13px] leading-[17px] font-medium tracking-[1.5px] transition-colors duration-300 hover:text-[#fa5959] active:opacity-60" href="#">Contact</a>
              </li>
            </ul>
           <a className="no-underline uppercase text-[#242a45] text-[13px] font-medium tracking-[1.5px] bg-[#fa5959] border-2 border-red-500 px-[31px] py-3 rounded-[5px]" href="#">Login</a>
            </nav>
        </div>
      </header>

      <main className="flex-grow">

        {/* HERO */}
        <div className="pt-[61px] pb-[124px] bg-no-repeat" style={{backgroundImage: `url(${bgImg})`, backgroundPosition: "calc(50% + 698px) 195px"}}>
          <div className="max-w-[1164px] w-full px-[30px] mx-auto relative flex items-start">
            <div className="flex flex-col min-w-[540px] pt-[70px] mr-[65px] -ml-2">
              <h1 className="mt-0 mb-6 text-[#242a45] text-[48px] leading-[52px] font-medium tracking-[-0.15px]">A Simple Bookmark Manager</h1>
              <p className="m-0 mb-8 text-[rgba(36,42,69,0.5)] text-[18px] leading-[28px]">A clean and simple interface to organize your favourite websites. Open a new browser tab and see your sites load instantly. Try it for free.</p>
              <div className="flex items-center">
                <button className="inline-block bg-[#5267df] text-white text-[14px] font-medium leading-[28px] px-6 py-2 rounded-[5px] border-2 border-transparent transition-all duration-300 hover:bg-transparent hover:border-[#5267df] hover:text-[#5267df] active:opacity-60 whitespace-nowrap">Get it on Chrome</button>
                <button className="inline-block bg-[#f7f7f7] text-[rgba(36,42,69,0.75)] text-[14px] font-medium leading-[28px] px-6 py-2 ml-4 rounded-[5px] border-2 border-transparent transition-all duration-300 hover:border-[rgba(36,42,69,0.75)] active:opacity-60 whitespace-nowrap">Get it on Firefox</button>
              </div>
            </div>
            <img className="flex-shrink-0 h-[385px] rounded-[27px] shadow-[0px_2px_4px_0px_#00000080]" src={tabletImg} alt="" aria-hidden="true" width="578" height="385"/>
          </div>
        </div>

        {/* INDEX-FEATURES */}
        <section className="pt-[57px] pb-[100px] bg-no-repeat" style={{backgroundImage: `url(${bgImg})`, backgroundPosition: "calc(50% - 583px) calc(50% + 193px)"}}>
          <div className="max-w-[1164px] w-full px-[30px] mx-auto">
            <div className="max-w-[540px] mx-auto text-center mb-10">
              <h2 className="mt-0 mb-4 text-[#242a45] text-[32px] leading-[52px] font-medium tracking-[-0.1px]">Features</h2>
              <p className="m-0 text-[rgba(36,42,69,0.5)] text-[18px] leading-[28px]">Our aim is to make it quick and easy for you to access your favourite websites. Your bookmarks sync between your devices so you can access them on the go.</p>
            </div>

            {/* TABS */}
            <ul className="relative flex justify-center m-0 p-0 list-none">
              {tabs.map((tab, i) => (
                <li key={tab.id} className="w-[243px] text-center border-b border-[rgba(73,93,207,0.2)]">
                  <button
                    onClick={() => setActiveTab(i)}
                    className={`w-full block py-[27px] no-underline capitalize text-[16px] border-b-4 bg-transparent border-none cursor-pointer transition-all duration-300
                      ${activeTab === i
                        ? 'border-b-4 border-[#fa5959] text-[#242a45] font-medium'
                        : 'border-b-4 border-transparent text-[rgba(36,42,69,0.75)]'
                      } hover:text-[#242a45]`}
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* TAB PANEL */}
            <div className="pt-[68px] pb-[72px]">
              {tabs.map((tab, i) => (
                <div key={tab.id} className={activeTab === i ? 'block' : 'hidden'}>
                  <div className="flex items-center justify-end">
                    <img className={`object-contain ${tab.imgClass}`} src={tab.img} alt={tab.title} width={tab.imgW} height={tab.imgH}/>
                    <div className="flex flex-col flex-shrink-0 items-start max-w-[445px]">
                      <h2 className="mt-0 mb-4 text-[#242a45] font-medium text-[32px] leading-[52px] tracking-[-0.1px]">{tab.title}</h2>
                      <p className="m-0 mb-[31px] text-[rgba(36,42,69,0.5)] text-[18px] leading-[28px]">{tab.desc}</p>
                      <a className="inline-block capitalize bg-[#5267df] text-white text-[14px] font-medium px-[22px] py-2 rounded-[5px] border-2 border-transparent no-underline transition-all duration-300 hover:opacity-80 active:opacity-60" href="#">More info</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXTENSION */}
        <section className="pt-[65px] pb-[75px]">
          <div className="max-w-[1164px] w-full px-[30px] mx-auto">
            <div className="max-w-[540px] mx-auto text-center mb-12">
              <h2 className="mt-0 mb-4 text-[#242a45] text-[32px] leading-[52px] font-medium tracking-[-0.1px]">Download the extension</h2>
              <p className="m-0 text-[rgba(36,42,69,0.5)] text-[18px] leading-[28px]">We've got more browsers in the pipeline. Please do let us know if you've got a favourite you'd like us to prioritize.</p>
            </div>
            <div className="flex justify-center">
              <ul className="flex flex-wrap m-0 p-0 list-none">
                {[
                  { img: chromeImg, alt: 'Chrome', title: 'Add to Chrome', desc: 'Minimum version 62', w: 102 },
                  { img: firefoxImg, alt: 'Firefox', title: 'Add to Firefox', desc: 'Minimum version 55', w: 105 },
                  { img: operaImg, alt: 'Opera', title: 'Add to Opera', desc: 'Minimum version 46', w: 96 },
                ].map((browser, i) => (
                  <li key={browser.alt} className={`${i !== 2 ? 'mr-[34px]' : ''} ${i === 1 ? 'mt-10' : ''} ${i === 2 ? 'mt-20' : ''}`}>
                    <div className="min-w-[280px] flex flex-col items-center shadow-[0px_10px_20px_-5px_rgba(73,93,207,0.2)] rounded-[15px] pt-[49px] px-6 pb-6 bg-no-repeat" style={{backgroundImage: `url(${bgDoteImg})`, backgroundPosition: "center calc(75% - 10px)"}}>
                      <img className="h-[100px] object-cover mb-8" src={browser.img} alt={browser.alt} width={browser.w} height="100"/>
                      <div className="text-center mb-[60px]">
                        <h3 className="mt-0 mb-[6px] text-[#242a45] text-[20px] font-medium tracking-[0.25px]">{browser.title}</h3>
                        <p className="m-0 text-[15px] text-[rgba(36,42,69,0.5)]">{browser.desc}</p>
                      </div>
                      <button className="w-full bg-[#5267df] text-white text-[14px] font-medium leading-[28px] px-6 py-2 rounded-[5px] border-2 border-transparent transition-all duration-300 hover:bg-transparent hover:border-[#5267df] hover:text-[#5267df] active:opacity-60" type="button">Add & Install Extension</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pt-[70px] pb-[150px]">
          <div className="max-w-[540px] mx-auto text-center mb-14">
            <h2 className="mt-0 mb-4 text-[#242a45] text-[32px] leading-[52px] font-medium tracking-[-0.1px]">Frequently Asked Questions</h2>
            <p className="m-0 text-[rgba(36,42,69,0.5)] text-[18px] leading-[28px]">Here are some of our FAQs. If you have any other questions you'd like answered please feel free to email us.</p>
          </div>

          <div className="flex flex-col items-center max-w-[540px] w-full mx-auto">
            <div className="mb-[54px] w-full">
              {faqs.map((faq, i) => (
                <div key={i} className="border-t border-[rgba(36,42,69,0.15)] last:border-b last:border-[rgba(36,42,69,0.15)]">
                  <header
                    className="relative flex items-center pt-5 pb-[13px] cursor-pointer group"
                    onClick={() => toggleFaq(i)}
                  >
                    <h3 className={`flex-grow m-0 mr-6 text-[18px] leading-[32px] font-normal transition-colors duration-300 ${openFaq === i ? 'text-[#fa5959]' : 'text-[#242a45] group-hover:text-[#fa5959]'}`}>
                      {faq.q}
                    </h3>
                    <svg
                      className={`block w-5 h-[13px] flex-shrink-0 transition-all duration-300 ${openFaq === i ? 'text-[#fa5959] rotate-180' : 'text-[#5267df]'}`}
                      width="20" height="13" fill="none" xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="m2 2 8 8 8-8" stroke="currentColor" strokeWidth="3"/>
                    </svg>
                  </header>
                  {openFaq === i && (
                    <div className="pb-[13px]">
                      <p className="m-0 text-[16px] leading-[36px] text-[rgba(36,42,69,0.75)]">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <a className="inline-block capitalize bg-[#5267df] text-white text-[14px] font-medium px-[22px] py-2 rounded-[5px] border-2 border-transparent no-underline transition-all duration-300 hover:opacity-80 active:opacity-60" href="#">More info</a>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#5267df]">
          <div className="max-w-[1164px] w-full px-[30px] mx-auto flex justify-center pt-[58px] pb-[74px]">
            <div className="flex flex-col items-center">
              <span className="inline-block mb-6 text-[13px] leading-[40px] tracking-[5px] font-medium text-white">35,000+ ALREADY JOINED</span>
              <h2 className="mt-0 mb-9 text-center text-white text-[32px] leading-[40px] tracking-[-0.1px]">Stay up-to-date with what<br/>we're doing</h2>
              <div className="flex">
                <div className="relative flex w-[300px] flex-col mr-4">
                  <input
                    className="z-[15] min-w-[300px] px-5 py-3 pr-[52px] border-2 border-transparent rounded-[5px] text-[14px] leading-[28px] placeholder:text-[rgba(36,42,69,0.25)]"
                    type="email"
                    placeholder="Enter your email address"
                    name="email"
                    required
                  />
                  <span className="hidden absolute top-[calc(100%-5px)] z-10 w-full px-3 pt-[6px] pb-1 italic text-white text-[10px] leading-[12px] font-medium tracking-[0.25px] bg-[#fa5959] rounded-b-[5px]">Whoops, make sure it's an email</span>
                </div>
                <button className="inline-block uppercase bg-[#fa5959] text-white text-[14px] font-medium leading-[28px] tracking-[1.5px] px-[22px] py-2 rounded-[5px] border-2 border-transparent transition-all duration-300 hover:bg-white hover:text-[#fa5959] hover:border-[#fa5959] active:opacity-60 whitespace-nowrap" type="submit">Contact Us</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SITE-FOOTER */}
      <footer className="py-8 bg-[#242a45]">
        <div className="max-w-[1164px] w-full px-[30px] mx-auto flex items-center">
          <a className="flex flex-shrink-0 transition-opacity duration-300 hover:opacity-80 active:opacity-60" href="/">
            <img className="w-[149px] h-[25px] object-cover" src={logoWhite} alt="Bookmark logo" width="149" height="25"/>
          </a>
          <div className="pl-[63px] mr-auto flex items-center">
            <ul className="flex items-center list-none m-0 mr-12 p-0">
              <li className="mr-11">
                <a className="uppercase text-white no-underline text-[13px] leading-[17px] font-medium tracking-[1.5px] transition-colors duration-300 hover:text-[#fa5959] active:opacity-60" href="#">Features</a>
              </li>
              <li className="mr-11">
                <a className="uppercase text-white no-underline text-[13px] leading-[17px] font-medium tracking-[1.5px] transition-colors duration-300 hover:text-[#fa5959] active:opacity-60" href="#">Pricing</a>
              </li>
              <li>
                <a className="uppercase text-white no-underline text-[13px] leading-[17px] font-medium tracking-[1.5px] transition-colors duration-300 hover:text-[#fa5959] active:opacity-60" href="#">Contact</a>
              </li>
            </ul>
          </div>
          <ul className="flex items-center p-0 m-0 list-none">
            <li className="mr-10">
              <a className="flex text-white transition-all duration-300 hover:text-[#fa5959] active:opacity-60" href="#" target="_blank" aria-label="Facebook">
                <img src={facebookIcon} alt="Facebook" width="24" height="24"/>
              </a>
            </li>
            <li>
              <a className="flex text-white transition-all duration-300 hover:text-[#fa5959] active:opacity-60" href="#" target="_blank" aria-label="Twitter">
                <img src={twitterIcon} alt="Twitter" width="24" height="20"/>
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  )
}

export default App