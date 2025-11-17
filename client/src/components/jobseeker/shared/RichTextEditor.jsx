import { useState, useRef, useEffect } from 'react'
import { 
  Bold, 
  Italic, 
  List, 
  ListOrdered, 
  Link as LinkIcon,
  Code
} from 'lucide-react'

export default function RichTextEditor({ 
  value, 
  onChange, 
  placeholder = 'Write something...',
  minHeight = '200px'
}) {
  const [isFocused, setIsFocused] = useState(false)
  const editorRef = useRef(null)

  useEffect(() => {
    // Only update if the content is different to avoid cursor issues
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      const selection = window.getSelection()
      const range = selection.rangeCount > 0 ? selection.getRangeAt(0) : null
      const startOffset = range?.startOffset || 0
      
      editorRef.current.innerHTML = value
      
      // Restore cursor position
      if (range && editorRef.current.firstChild) {
        try {
          const newRange = document.createRange()
          const textNode = editorRef.current.firstChild
          newRange.setStart(textNode, Math.min(startOffset, textNode.length || 0))
          newRange.collapse(true)
          selection.removeAllRanges()
          selection.addRange(newRange)
        } catch (e) {
          // Ignore cursor restoration errors
        }
      }
    }
  }, [value])

  const handleFormat = (command, commandValue = null) => {
    document.execCommand(command, false, commandValue)
    editorRef.current?.focus()
  }

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const text = e.clipboardData.getData('text/plain')
    
    // Check if we're inside a code block
    const selection = window.getSelection()
    const node = selection.anchorNode
    const isInCodeBlock = node?.parentElement?.classList?.contains('code-block') || 
                          node?.parentElement?.tagName === 'PRE'
    
    if (isInCodeBlock) {
      // If in code block, just insert plain text
      document.execCommand('insertText', false, text)
    } else {
      // If not in code block, insert as plain text (no line breaks create new blocks)
      document.execCommand('insertText', false, text)
    }
  }

  const handleKeyDown = (e) => {
    // Handle Enter key in code blocks
    if (e.key === 'Enter') {
      const selection = window.getSelection()
      const node = selection.anchorNode
      const codeBlock = node?.parentElement?.classList?.contains('code-block') ? node.parentElement :
                        node?.parentElement?.tagName === 'PRE' ? node.parentElement : null
      
      if (codeBlock) {
        // Check if we're at the end of the code block
        const range = selection.getRangeAt(0)
        const isAtEnd = range.endOffset === node.textContent.length
        
        if (e.shiftKey || !isAtEnd) {
          // Shift+Enter or not at end: insert line break in code block
          e.preventDefault()
          document.execCommand('insertText', false, '\n')
        } else {
          // Enter at end: exit code block and continue normal text
          e.preventDefault()
          const br = document.createElement('br')
          const textNode = document.createTextNode('\u200B') // Zero-width space
          codeBlock.parentNode.insertBefore(br, codeBlock.nextSibling)
          codeBlock.parentNode.insertBefore(textNode, br.nextSibling)
          
          // Move cursor after the code block
          const newRange = document.createRange()
          newRange.setStartAfter(textNode)
          newRange.collapse(true)
          selection.removeAllRanges()
          selection.addRange(newRange)
          
          handleInput()
        }
      }
    }
  }

  const insertCodeBlock = () => {
    const selection = window.getSelection()
    const selectedText = selection.toString()
    
    const codeBlock = document.createElement('pre')
    codeBlock.className = 'code-block'
    codeBlock.contentEditable = 'true'
    codeBlock.textContent = selectedText || 'Enter code here...'
    
    const range = selection.getRangeAt(0)
    range.deleteContents()
    range.insertNode(codeBlock)
    
    // Add a line break after code block
    const br = document.createElement('br')
    codeBlock.parentNode.insertBefore(br, codeBlock.nextSibling)
    
    // Focus the code block
    const newRange = document.createRange()
    newRange.selectNodeContents(codeBlock)
    newRange.collapse(false)
    selection.removeAllRanges()
    selection.addRange(newRange)
    
    editorRef.current?.focus()
    handleInput()
  }

  const toolbarButtons = [
    { icon: Bold, command: 'bold', label: 'Bold (Ctrl+B)' },
    { icon: Italic, command: 'italic', label: 'Italic (Ctrl+I)' },
    { icon: List, command: 'insertUnorderedList', label: 'Bullet List' },
    { icon: ListOrdered, command: 'insertOrderedList', label: 'Numbered List' },
    { icon: LinkIcon, command: 'createLink', label: 'Insert Link', prompt: true },
    { icon: Code, command: 'custom', customHandler: insertCodeBlock, label: 'Code Block' },
  ]

  return (
    <div className={`border rounded-xl overflow-hidden transition-all ${
      isFocused 
        ? 'border-indigo-500 dark:border-indigo-400 ring-2 ring-indigo-500/20' 
        : 'border-gray-300 dark:border-gray-600'
    }`}>
      {/* Toolbar */}
      <div className="flex items-center gap-1 px-3 py-2 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        {toolbarButtons.map((button, index) => (
          <button
            key={index}
            type="button"
            onMouseDown={(e) => {
              e.preventDefault() // Prevent losing focus
              if (button.customHandler) {
                button.customHandler()
              } else if (button.prompt) {
                const url = prompt('Enter URL:')
                if (url) handleFormat(button.command, url)
              } else {
                handleFormat(button.command, button.value)
              }
            }}
            className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
            title={button.label}
          >
            <button.icon className="w-4 h-4" />
          </button>
        ))}
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onPaste={handlePaste}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="px-4 py-3 outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white overflow-auto"
        style={{ minHeight }}
        suppressContentEditableWarning
        data-placeholder={placeholder}
      />

      <style>{`
        [contentEditable]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
          pointer-events: none;
          position: absolute;
        }
        
        [contentEditable] {
          position: relative;
        }
        
        [contentEditable] ul,
        [contentEditable] ol {
          padding-left: 2rem;
          margin: 0.5rem 0;
        }
        
        [contentEditable] ul {
          list-style-type: disc;
        }
        
        [contentEditable] ol {
          list-style-type: decimal;
        }
        
        [contentEditable] li {
          margin: 0.25rem 0;
        }
        
        [contentEditable] a {
          color: #6366f1;
          text-decoration: underline;
        }
        
        [contentEditable] pre,
        [contentEditable] .code-block {
          background-color: #f3f4f6;
          border: 1px solid #e5e7eb;
          border-left: 3px solid #6366f1;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          overflow-x: auto;
          font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', 'Consolas', 'source-code-pro', monospace;
          font-size: 0.875rem;
          line-height: 1.5;
          margin: 0.75rem 0;
          color: #1f2937;
          white-space: pre-wrap;
          word-wrap: break-word;
        }
        
        .dark [contentEditable] pre,
        .dark [contentEditable] .code-block {
          background-color: #1f2937;
          border-color: #374151;
          border-left-color: #6366f1;
          color: #f3f4f6;
        }
        
        [contentEditable] strong {
          font-weight: 700;
        }
        
        [contentEditable] em {
          font-style: italic;
        }
      `}</style>
    </div>
  )
}
