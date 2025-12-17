import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import Home from './Pages/Home'
import ErrorPage from './Components/ErrorPage'
import AboutPage from './Pages/AboutPage'
import ContactPage from './Pages/ContactPage'
import WebDevelopment from './Pages/WebDev'
import WebDesign from './Pages/WebDesign'
import GraphicDesign from './Pages/GraphicDesign'
import MobileAppDevelopment from './Pages/MobileDevelopment'
import WordPress from './Pages/WordPress'
import SEO from './Pages/SEO'
import OpenSource from './Pages/OpenSource'
import ECommerce from './Pages/Ecommerce'
import EnigmaPro from './Pages/EnigmaPro'
import GuardianPremium from './Pages/GuardianPremium'
import DigicrewPremium from './Pages/DigicrewPremium'
import CreativePremium from './Pages/CreativePremium'
import CorporalPremium from './Pages/CorporalPremium'
import Services from './Pages/Services'
import Themes from './Pages/Theme'


const App = () => {
  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/about",
          element:<AboutPage/>
        },
        {
          path:"/contact",
          element:<ContactPage/>
        },
        {
          path:"/services/web-development",
          element:<WebDevelopment/>
        },
        {
          path:"/services/web-design",
          element:<WebDesign/>
        },
        {
          path:"/services/graphic-design",
          element:<GraphicDesign/>
        },
        {
          path:"/services/mobile-app",
          element:<MobileAppDevelopment/>
        },
        {
          path:"/services/wordpress",
          element:<WordPress/>
        },
        {
          path:"/services/seo",
          element:<SEO/>
        },
        {
          path:"/services/open-source",
          element:<OpenSource/>
        },
        {
          path:"/services/ecommerce",
          element:<ECommerce/>
        },
        {
          path:"/themes/enigma-pro",
          element:<EnigmaPro/>
        },
        {
          path:"/themes/guardian-premium",
          element:<GuardianPremium/>
        },
        {
          path:"/themes/digicrew-premium",
          element:<DigicrewPremium/>
        },
        {
          path:"/themes/creative-premium",
          element:<CreativePremium/>
        },
        {
          path:"/themes/corporal-premium",
          element:<CorporalPremium/>
        },
        {
          path:"/services",
          element:<Services/>
        },
        {
          path:"/themes",
          element:<Themes/>
        },
      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App