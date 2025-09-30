"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  ChevronLeft,
  ChevronRight,
  Code,
  Eye,
  FileText,
  Send,
  Terminal,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

// Types for our application states
type AppState = "landing" | "thinking" | "code-generation" | "preview"

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
}

// Landing State Component
const LandingState = ({
  onSubmit,
}: {
  onSubmit: (message: string) => void
}) => {
  const [input, setInput] = useState("build a landing page like google.com")
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      onSubmit(input)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="h-[calc(100vh-70px)] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-background via-background to-muted/20 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-20 left-20 w-32 h-32 bg-primary/5 rounded-full blur-xl"
      />
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-20 right-20 w-40 h-40 bg-blue-500/5 rounded-full blur-xl"
      />
      <motion.div
        animate={{
          x: [0, 60, 0],
          y: [0, -30, 0],
          rotate: [0, -180, -360],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 w-24 h-24 bg-purple-500/5 rounded-full blur-xl"
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-center mb-12 relative z-10"
      >
        <h1 className="text-5xl font-bold text-foreground mb-4">
          What do you want to build?
        </h1>
        <p className="text-xl text-muted-foreground">
          prompt, run, edit, and deploy changes
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        onSubmit={handleSubmit}
        className="w-full max-w-2xl relative z-10"
      >
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative bg-background/80 backdrop-blur-sm border border-border rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
            <label className="block text-sm font-medium text-foreground mb-3">
              How can Codemod help today?
            </label>
            <div className="flex items-center gap-3">
              <div className="shrink-0 size-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                A
              </div>
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 border-0 bg-transparent text-lg placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
                placeholder="build a landing page like google.com"
              />
              <Button
                type="submit"
                size="icon"
                className="shrink-0 hover:scale-105 transition-transform duration-200"
                disabled={!input.trim()}
              >
                <Send className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.form>
    </motion.div>
  )
}

// Thinking State Component
const ThinkingState = ({ userMessage }: { userMessage: string }) => {
  const [thinkingStep, setThinkingStep] = useState(0)
  const thinkingSteps = [
    "Analyzing your request...",
    "Planning the implementation...",
    "Generating code structure...",
    "Preparing the preview...",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setThinkingStep((prev) => (prev + 1) % thinkingSteps.length)
    }, 1500)
    return () => clearInterval(interval)
  }, [thinkingSteps.length])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="h-[calc(100vh-70px)] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-background via-background to-muted/20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-2xl mb-8"
      >
        <div className="bg-background/80 backdrop-blur-sm border border-border rounded-xl p-6 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="shrink-0 size-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
              A
            </div>
            <span className="text-lg text-foreground">{userMessage}</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center space-y-6"
      >
        <motion.div
          key={thinkingStep}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="text-lg font-medium text-muted-foreground"
        >
          {thinkingSteps[thinkingStep]}
        </motion.div>

        <div className="flex items-center justify-center gap-2">
          <motion.div
            animate={{
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
            className="size-2 bg-primary rounded-full"
          />
          <motion.div
            animate={{
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
            className="size-2 bg-primary rounded-full"
          />
          <motion.div
            animate={{
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
            className="size-2 bg-primary rounded-full"
          />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center gap-4 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <div className="size-2 bg-green-500 rounded-full animate-pulse" />
            <span>AI Assistant</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="size-2 bg-blue-500 rounded-full animate-pulse" />
            <span>Code Generator</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="size-2 bg-purple-500 rounded-full animate-pulse" />
            <span>Preview Engine</span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

// Code Generation State Component
const CodeGenerationState = ({ userMessage }: { userMessage: string }) => {
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false)
  const [codeGenerationStep, setCodeGenerationStep] = useState(0)
  const [isGenerating, setIsGenerating] = useState(true)

  const generationSteps = [
    "Creating HTML structure...",
    "Adding CSS styling...",
    "Implementing JavaScript functionality...",
    "Optimizing for performance...",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCodeGenerationStep((prev) => {
        if (prev < generationSteps.length - 1) {
          return prev + 1
        } else {
          setIsGenerating(false)
          return prev
        }
      })
    }, 2000)
    return () => clearInterval(interval)
  }, [generationSteps.length])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="h-[calc(100vh-70px)] flex"
    >
      {/* Left Panel - AI Chat */}
      <motion.div
        initial={{ width: "40%" }}
        animate={{ width: leftPanelCollapsed ? "60px" : "40%" }}
        transition={{ duration: 0.3 }}
        className="border-r border-border bg-background"
      >
        <div className="h-full flex flex-col">
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              {!leftPanelCollapsed && (
                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-lg font-semibold"
                >
                  AI Assistant
                </motion.h2>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLeftPanelCollapsed(!leftPanelCollapsed)}
                className="ml-auto hover:bg-muted/50 transition-colors duration-200"
              >
                {leftPanelCollapsed ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {!leftPanelCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex-1 p-4 overflow-y-auto"
            >
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-sm font-medium">
                    U
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3 max-w-[80%]">
                    <p className="text-sm">{userMessage}</p>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                    A
                  </div>
                  <div className="bg-primary/5 rounded-lg p-3 max-w-[80%]">
                    <p className="text-sm">
                      Based on your request, I&apos;ll create a modern landing
                      page inspired by Google&apos;s design principles. Let me
                      generate the code structure for you.
                    </p>
                  </div>
                </motion.div>

                {isGenerating && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      A
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-3 max-w-[80%]">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                        <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                          {generationSteps[codeGenerationStep]}
                        </span>
                      </div>
                      <div className="w-full bg-blue-200 dark:bg-blue-800 rounded-full h-1">
                        <motion.div
                          className="bg-blue-500 h-1 rounded-full"
                          initial={{ width: "0%" }}
                          animate={{
                            width: `${
                              ((codeGenerationStep + 1) /
                                generationSteps.length) *
                              100
                            }%`,
                          }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Right Panel - Code Editor */}
      <motion.div
        initial={{ width: "60%" }}
        animate={{ width: leftPanelCollapsed ? "calc(100% - 60px)" : "60%" }}
        transition={{ duration: 0.3 }}
        className="bg-background"
      >
        <div className="h-full flex flex-col">
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Code className="h-4 w-4" />
              <span className="text-lg font-semibold">Code Editor</span>
              {isGenerating && (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="ml-auto"
                >
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full" />
                </motion.div>
              )}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex-1 p-4 overflow-y-auto"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      index.html
                      <Badge variant="secondary" className="ml-auto">
                        Generated
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <pre className="text-xs bg-muted/50 p-3 rounded overflow-x-auto">
                      {`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modern Landing Page</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <div class="hero">
            <h1>Welcome to Our Platform</h1>
            <div class="search-box">
                <input type="text" placeholder="Search anything...">
                <button>Search</button>
            </div>
        </div>
    </div>
    <script src="script.js"></script>
</body>
</html>`}
                    </pre>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
              >
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      styles.css
                      <Badge variant="secondary" className="ml-auto">
                        Generated
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <pre className="text-xs bg-muted/50 p-3 rounded overflow-x-auto">
                      {`.hero {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 12px;
    padding: 100px 20px;
    text-align: center;
}

.search-box {
    max-width: 500px;
    margin: 0 auto;
    display: flex;
    gap: 10px;
}

.search-box input {
    flex: 1;
    padding: 12px 20px;
    border: none;
    border-radius: 24px;
    font-size: 16px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.search-box button {
    padding: 12px 24px;
    background: white;
    color: #667eea;
    border: none;
    border-radius: 24px;
    font-weight: 600;
    cursor: pointer;
}`}
                    </pre>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 }}
              >
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      script.js
                      <Badge variant="secondary" className="ml-auto">
                        Generated
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <pre className="text-xs bg-muted/50 p-3 rounded overflow-x-auto">
                      {`document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.search-box input');
    const searchButton = document.querySelector('.search-box button');
    
    searchButton.addEventListener('click', function() {
        const query = searchInput.value;
        if (query.trim()) {
            console.log('Searching for:', query);
            // Add search functionality here
        }
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchButton.click();
        }
    });
});`}
                    </pre>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Preview State Component
const PreviewState = ({ userMessage }: { userMessage: string }) => {
  const [activeTab, setActiveTab] = useState<"code" | "preview">("code")
  const [leftSidebarCollapsed, setLeftSidebarCollapsed] = useState(false)
  const [selectedFile, setSelectedFile] = useState("index.html")
  const [isPreviewLoading, setIsPreviewLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPreviewLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="h-[calc(100vh-70px)] flex"
    >
      {/* Left Panel - File Explorer + Code Editor */}
      <motion.div
        initial={{ width: "40%" }}
        animate={{ width: leftSidebarCollapsed ? "60px" : "40%" }}
        transition={{ duration: 0.3 }}
        className="border-r border-border bg-background"
      >
        <div className="h-full flex">
          {/* File Explorer Sidebar */}
          <motion.div
            initial={{ width: "200px" }}
            animate={{ width: leftSidebarCollapsed ? "60px" : "200px" }}
            transition={{ duration: 0.3 }}
            className="border-r border-border bg-muted/20"
          >
            <div className="p-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLeftSidebarCollapsed(!leftSidebarCollapsed)}
                className="w-full"
              >
                {leftSidebarCollapsed ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
              </Button>
            </div>

            {!leftSidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="p-3 space-y-2"
              >
                <div className="text-xs font-medium text-muted-foreground mb-2">
                  Files
                </div>
                <div className="space-y-1">
                  <motion.div
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedFile("index.html")}
                    className={`flex items-center gap-2 text-sm p-1 rounded cursor-pointer transition-colors duration-200 ${
                      selectedFile === "index.html"
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-muted/50"
                    }`}
                  >
                    <FileText className="size-3" />
                    index.html
                    {selectedFile === "index.html" && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="ml-auto size-2 bg-primary rounded-full"
                      />
                    )}
                  </motion.div>
                  <motion.div
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedFile("styles.css")}
                    className={`flex items-center gap-2 text-sm p-1 rounded cursor-pointer transition-colors duration-200 ${
                      selectedFile === "styles.css"
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-muted/50"
                    }`}
                  >
                    <FileText className="size-3" />
                    styles.css
                    {selectedFile === "styles.css" && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="ml-auto size-2 bg-primary rounded-full"
                      />
                    )}
                  </motion.div>
                  <motion.div
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedFile("script.js")}
                    className={`flex items-center gap-2 text-sm p-1 rounded cursor-pointer transition-colors duration-200 ${
                      selectedFile === "script.js"
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-muted/50"
                    }`}
                  >
                    <FileText className="size-3" />
                    script.js
                    {selectedFile === "script.js" && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="ml-auto size-2 bg-primary rounded-full"
                      />
                    )}
                  </motion.div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Code Editor */}
          <div className="flex-1 flex flex-col">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Code className="size-4" />
                  <span className="text-lg font-semibold">Code Editor</span>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant={activeTab === "code" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setActiveTab("code")}
                    className="text-xs"
                  >
                    Code
                  </Button>
                  <Button
                    variant={activeTab === "preview" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setActiveTab("preview")}
                    className="text-xs"
                  >
                    Preview
                  </Button>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex-1 p-4 overflow-y-auto"
            >
              <pre className="text-xs bg-muted/50 p-4 rounded overflow-x-auto">
                {`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modern Landing Page</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <div class="hero">
            <h1>Welcome to Our Platform</h1>
            <div class="search-box">
                <input type="text" placeholder="Search anything...">
                <button>Search</button>
            </div>
        </div>
    </div>
    <script src="script.js"></script>
</body>
</html>`}
              </pre>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Right Panel - Preview */}
      <motion.div
        initial={{ width: "60%" }}
        animate={{ width: leftSidebarCollapsed ? "calc(100% - 60px)" : "60%" }}
        transition={{ duration: 0.3 }}
        className="bg-background"
      >
        <div className="h-full flex flex-col">
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              <span className="text-lg font-semibold">Preview</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="flex-1 p-4"
          >
            <div className="h-full bg-white rounded-lg shadow-lg overflow-hidden relative">
              {isPreviewLoading ? (
                <div className="h-full flex items-center justify-center bg-muted/20">
                  <div className="text-center space-y-4">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto"
                    />
                    <p className="text-sm text-muted-foreground">
                      Loading preview...
                    </p>
                  </div>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center"
                >
                  <div className="text-center text-white">
                    <motion.h1
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="text-4xl font-bold mb-6"
                    >
                      Welcome to Our Platform
                    </motion.h1>
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="max-w-md mx-auto"
                    >
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Search anything..."
                          className="flex-1 px-4 py-3 rounded-full border-0 shadow-lg focus:outline-none focus:ring-2 focus:ring-white/50"
                        />
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-6 py-3 bg-white text-blue-600 rounded-full font-medium shadow-lg hover:shadow-xl transition-shadow"
                        >
                          Search
                        </motion.button>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Main App Component
export default function IndexPage() {
  const [appState, setAppState] = useState<AppState>("landing")
  const [userMessage, setUserMessage] = useState("")

  const handleSubmit = async (message: string) => {
    setUserMessage(message)

    // Transition to thinking state
    setAppState("thinking")

    // Simulate AI thinking time with progress
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Transition to code generation state
    setAppState("code-generation")

    // Simulate code generation time with progress
    await new Promise((resolve) => setTimeout(resolve, 4000))

    // Transition to preview state
    setAppState("preview")
  }

  const resetApp = () => {
    setAppState("landing")
    setUserMessage("")
  }

  return (
    <div className="relative">
      {/* Reset Button */}
      {appState !== "landing" && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-4 right-4 z-10"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="outline" onClick={resetApp}>
              Start Over
            </Button>
          </motion.div>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {appState === "landing" && (
          <motion.div
            key="landing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <LandingState onSubmit={handleSubmit} />
          </motion.div>
        )}
        {appState === "thinking" && (
          <motion.div
            key="thinking"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <ThinkingState userMessage={userMessage} />
          </motion.div>
        )}
        {appState === "code-generation" && (
          <motion.div
            key="code-generation"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <CodeGenerationState userMessage={userMessage} />
          </motion.div>
        )}
        {appState === "preview" && (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <PreviewState userMessage={userMessage} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
