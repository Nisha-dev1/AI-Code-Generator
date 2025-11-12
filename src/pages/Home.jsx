import React, { useState } from 'react'
import Select from 'react-select';
import { BsStars } from 'react-icons/bs';
import { HiOutlineCode } from 'react-icons/hi';
import Editor from '@monaco-editor/react';
import { IoCloseSharp, IoCopy } from 'react-icons/io5';
import { PiExportBold } from 'react-icons/pi';
import { ImNewTab } from 'react-icons/im';
import { FiRefreshCcw } from 'react-icons/fi';
import { GoogleGenAI } from "@google/genai";
import { ClipLoader } from 'react-spinners';
import { toast } from 'react-toastify';

const Home = () => {

  // ✅ Fixed typos in options
  const options = [
    { value: 'html-css', label: 'HTML + CSS' },
    { value: 'html-tailwind', label: 'HTML + Tailwind CSS' },
    { value: 'html-bootstrap', label: 'HTML + Bootstrap' },
    { value: 'html-css-js', label: 'HTML + CSS + JS' },
    { value: 'html-tailwind-bootstrap', label: 'HTML + Tailwind + Bootstrap' },
  ];

  const [outputScreen, setOutputScreen] = useState(false);
  const [tab, setTab] = useState(1);
  const [prompt, setPrompt] = useState("");
  const [frameWork, setFrameWork] = useState(options[0]);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [isNewTabOpen, setIsNewTabOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // ✅ Extract code safely
  function extractCode(response) {
    const match = response.match(/```(?:\w+)?\n?([\s\S]*?)```/);
    return match ? match[1].trim() : response.trim();
  }

  // ⚠️ API Key (you said you want it inside the file)
  const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY
  });

  // ✅ Generate code
  async function getResponse() {
    if (!prompt.trim()) return toast.error("Please describe your component first");

    try {
      setLoading(true);
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
     You are an experienced programmer with expertise in web development and UI/UX design. You create modern, animated, and fully responsive UI components. You are highly skilled in HTML, CSS, Tailwind CSS, Bootstrap, JavaScript, React, Next.js, Vue.js, Angular, and more.

Now, generate a UI component for: ${prompt}  
Framework to use: ${frameWork.value}  

Requirements:  
- The code must be clean, well-structured, and easy to understand.  
- Optimize for SEO where applicable.  
- Focus on creating a modern, animated, and responsive UI design.  
- Include high-quality hover effects, shadows, animations, colors, and typography.  
- Return ONLY the code, formatted properly in **Markdown fenced code blocks**.  
- Do NOT include explanations, text, comments, or anything else besides the code.  
- And give the whole code in a single HTML file.
      `,
      });

      setCode(extractCode(response.text));
      setOutputScreen(true);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while generating code");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Copy Code
  const copyCode = async () => {
    if (!code.trim()) return toast.error("No code to copy");
    try {
      await navigator.clipboard.writeText(code);
      toast.success("Code copied to clipboard");
    } catch (err) {
      console.error('Failed to copy: ', err);
      toast.error("Failed to copy");
    }
  };

  // ✅ Download Code
  const downnloadFile = () => {
    if (!code.trim()) return toast.error("No code to download");

    const fileName = "GenUI-Code.html"
    const blob = new Blob([code], { type: 'text/plain' });
    let url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("File downloaded");
  };

  return (
    <>
      {/* ✅ Better responsive layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-6 lg:px-16 min-h-screen bg-white dark:bg-[#0f0f11] transition-colors duration-300">
        {/* Left Section */}
        <div className="w-full py-6 rounded-xl bg-gray-50 dark:bg-[#141319] mt-5 p-5">
          <h3 className='text-[25px] font-semibold sp-text'>AI Component Generator</h3>
          <p className='text-gray-600 dark:text-gray-400 mt-2 text-[16px]'>Describe your component and let AI code it for you.</p>

          <p className='text-[15px] font-[700] mt-4 text-gray-900 dark:text-white'>Framework</p>
          <Select
            className='mt-2'
            options={options}
            value={frameWork}
            styles={{
              control: (base, state) => ({
                ...base,
                backgroundColor: state.isFocused 
                  ? "white" 
                  : "rgb(249, 250, 251)",
                borderColor: state.isFocused ? "#9333ea" : "#d1d5db",
                color: "#1f2937",
                boxShadow: state.isFocused ? "0 0 0 3px rgba(147, 51, 234, 0.1)" : "none",
                transition: "all 0.2s ease",
              }),
              menu: (base) => ({
                ...base,
                backgroundColor: "white",
                color: "#1f2937",
                border: "1px solid #d1d5db",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
              }),
              option: (base, state) => ({
                ...base,
                backgroundColor: state.isSelected
                  ? "#9333ea"
                  : state.isFocused
                    ? "#f3f4f6"
                    : "white",
                color: state.isSelected ? "white" : "#1f2937",
                transition: "all 0.15s ease",
                cursor: "pointer",
                "&:active": { backgroundColor: "#7c3aed" }
              }),
              singleValue: (base) => ({ ...base, color: "#1f2937" }),
              placeholder: (base) => ({ ...base, color: "#9ca3af" }),
              input: (base) => ({ ...base, color: "#1f2937" })
            }}
            onChange={(selected) => setFrameWork(selected)}
          />

          <p className='text-[15px] font-[700] mt-5 text-gray-900 dark:text-white'>Describe your component</p>
          <textarea
            onChange={(e) => setPrompt(e.target.value)}
            value={prompt}
            className='w-full min-h-[200px] rounded-xl bg-white dark:bg-[#09090B] mt-3 p-3 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-2 focus:ring-purple-500 border border-gray-300 dark:border-gray-700 resize-none'
            placeholder="Describe your component in detail and AI will generate it..."
          ></textarea>

          <div className="flex items-center justify-between mt-3">
            <p className='text-gray-600 dark:text-gray-400 text-sm'>Click on generate button to get your code</p>
            <button
              onClick={getResponse}
              className="flex items-center p-3 rounded-lg border-0 bg-gradient-to-r from-purple-400 to-purple-600 px-5 gap-2 transition-all hover:opacity-80 hover:scale-105 active:scale-95"
            >
              {loading ? <ClipLoader color='white' size={18} /> : <BsStars />}
              Generate
            </button>
          </div>
        </div>

        {/* Right Section (preview) - inner panel to match polished UI */}
        <div className="relative mt-2 w-full h-[100vh]">
          <div className="h-full p-6 rounded-2xl bg-white dark:bg-[#0f0f11] border border-gray-200 dark:border-[#1f1f23] shadow-sm dark:shadow-2xl overflow-hidden">
            {
              !outputScreen ? (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-[90px] h-[90px] rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shadow-xl border border-white/10">
                      <HiOutlineCode className="text-white text-2xl" />
                    </div>
                    <p className='text-[16px] text-gray-600 dark:text-gray-400'>Your component & code will appear here.</p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Tabs */}
                  <div className="flex items-center gap-3 px-2 mb-4">
                    <button
                      onClick={() => setTab(1)}
                      className={`flex-1 py-2 rounded-lg transition-all font-medium ${tab === 1 ? "bg-purple-600 text-white shadow-md" : "bg-gray-50 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-700"}`}
                    >
                      Code
                    </button>
                    <button
                      onClick={() => setTab(2)}
                      className={`flex-1 py-2 rounded-lg transition-all font-medium ${tab === 2 ? "bg-purple-600 text-white shadow-md" : "bg-gray-50 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-700"}`}
                    >
                      Preview
                    </button>
                  </div>

                  {/* Toolbar */}
                  <div className="flex items-center justify-between px-2 mb-3">
                    <p className='font-bold text-gray-900 dark:text-gray-200'>Code Editor</p>
                    <div className="flex items-center gap-2">
                      {tab === 1 ? (
                        <>
                          <button onClick={copyCode} className="w-10 h-10 rounded-lg border border-gray-300 dark:border-zinc-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-[#242428] text-gray-700 dark:text-gray-300 transition-colors"><IoCopy /></button>
                          <button onClick={downnloadFile} className="w-10 h-10 rounded-lg border border-gray-300 dark:border-zinc-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-[#242428] text-gray-700 dark:text-gray-300 transition-colors"><PiExportBold /></button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => setIsNewTabOpen(true)} className="w-10 h-10 rounded-lg border border-gray-300 dark:border-zinc-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-[#242428] text-gray-700 dark:text-gray-300 transition-colors"><ImNewTab /></button>
                          <button onClick={() => setRefreshKey(prev => prev + 1)} className="w-10 h-10 rounded-lg border border-gray-300 dark:border-zinc-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-[#242428] text-gray-700 dark:text-gray-300 transition-colors"><FiRefreshCcw /></button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Editor / Preview */}
                  <div className="h-[calc(100%_-_104px)] rounded-lg overflow-hidden border border-gray-100 dark:border-[#262629]">
                    {tab === 1 ? (
                      <Editor value={code} height="100%" theme='vs-dark' language="html" />
                    ) : (
                      <iframe key={refreshKey} srcDoc={code} className="w-full h-full bg-white dark:bg-[#0f0f11]" />
                    )}
                  </div>
                </>
              )
            }
          </div>
        </div>
      </div>

      {/* ✅ Fullscreen Preview Overlay */}
      {isNewTabOpen && (
        <div className="absolute inset-0 bg-white dark:bg-[#0f0f11] w-screen h-screen overflow-auto">
          <div className="text-gray-900 dark:text-white w-full h-[60px] flex items-center justify-between px-5 bg-gray-100 dark:bg-[#141319] border-b border-gray-300 dark:border-gray-700">
            <p className='font-bold'>Preview</p>
            <button onClick={() => setIsNewTabOpen(false)} className="w-10 h-10 rounded-xl border border-gray-400 dark:border-gray-600 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-[#242428] text-gray-700 dark:text-gray-300">
              <IoCloseSharp />
            </button>
          </div>
          <iframe srcDoc={code} className="w-full h-[calc(100vh-60px)]"></iframe>
        </div>
      )}
    </>
  )
}

export default Home