import React, { useContext } from 'react'
import { FaUser } from 'react-icons/fa'
import { BsSunFill, BsMoonStarsFill } from 'react-icons/bs'
import { RiSettings3Fill } from 'react-icons/ri'
import { ThemeContext } from '../context/ThemeContext'

const Navbar = () => {
  const { isDark, toggleTheme } = useContext(ThemeContext)

  return (
    <>
      <div className="nav flex items-center justify-between px-[100px] h-[90px] border-b-[1px] border-gray-200 dark:border-gray-800 bg-white dark:bg-[#141319] shadow-sm dark:shadow-md transition-all duration-300">
        <div className="logo">
         <h3 className='text-[25px] font-[700] sp-text text-gray-900 '>GenUI</h3>
        </div>
        <div className="icons flex items-center gap-[15px]">
          <button 
            onClick={toggleTheme}
            className="icon bg-gray-100 dark:bg-[#242428] text-gray-700 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-[#2a2a30] transition-all duration-300 shadow-sm"
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? <BsSunFill size={18} /> : <BsMoonStarsFill size={18} />}
          </button>
          <div className="icon bg-gray-100 dark:bg-[#242428] text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-[#2a2a30] transition-all duration-300 shadow-sm"><FaUser /></div>
          <div className="icon bg-gray-100 dark:bg-[#242428] text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-[#2a2a30] transition-all duration-300 shadow-sm"><RiSettings3Fill /></div>
        </div>
      </div>
    </>
  )
}

export default Navbar