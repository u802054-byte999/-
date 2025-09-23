
import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const renderLine = (line: string, index: number) => {
    // Headings
    if (line.startsWith('# ')) {
      return <h1 key={index} className="text-2xl font-bold mt-4 mb-2">{line.substring(2)}</h1>;
    }
    if (line.startsWith('## ')) {
      return <h2 key={index} className="text-xl font-bold mt-4 mb-2">{line.substring(3)}</h2>;
    }
    if (line.startsWith('### ')) {
      return <h3 key={index} className="text-lg font-bold mt-4 mb-2">{line.substring(4)}</h3>;
    }

    // Unordered list
    if (line.startsWith('* ') || line.startsWith('- ')) {
      return <li key={index} className="ml-6">{renderInlineFormatting(line.substring(2))}</li>;
    }

    // Ordered list
    if (/^\d+\.\s/.test(line)) {
        return <li key={index} className="ml-6">{renderInlineFormatting(line.replace(/^\d+\.\s/, ''))}</li>;
    }

    // Blockquote
    if (line.startsWith('> ')) {
        return <blockquote key={index} className="border-l-4 border-slate-300 dark:border-slate-600 pl-4 italic my-2">{renderInlineFormatting(line.substring(2))}</blockquote>;
    }
    
    // Code block
    if (line.startsWith('```')) {
      // This is a simple implementation and doesn't handle multi-line code blocks well.
      // For this app, we'll treat it as preformatted text.
      return <pre key={index} className="bg-slate-200 dark:bg-slate-900 rounded p-2 my-2 overflow-x-auto"><code>{line.replace(/`/g, '')}</code></pre>;
    }


    // Paragraphs
    if (line.trim() === '') {
        return <br key={index} />;
    }
    
    return <p key={index} className="my-1">{renderInlineFormatting(line)}</p>;
  };
  
  const renderInlineFormatting = (text: string) => {
    // Bold, Italic, Code
    const parts = text.split(/(\*\*.*?\*\*|`.*?`|\*.*\*)/g);
    return parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*')) {
            return <em key={i}>{part.slice(1, -1)}</em>;
        }
        if (part.startsWith('`') && part.endsWith('`')) {
            return <code key={i} className="bg-slate-200 dark:bg-slate-700 text-red-500 dark:text-red-400 rounded px-1 py-0.5 text-sm">{part.slice(1, -1)}</code>;
        }
        return part;
    });
  };

  const lines = content.split('\n');
  
  // Group list items
  const groupedElements: React.ReactNode[][] = [];
  let currentList: React.ReactNode[] = [];

  lines.forEach((line, index) => {
      if (line.startsWith('* ') || line.startsWith('- ') || /^\d+\.\s/.test(line)) {
          currentList.push(renderLine(line, index));
      } else {
          if (currentList.length > 0) {
              const listType = (currentList[0] as React.ReactElement).props.children[0]?.props?.children?.startsWith?.('* ') || (currentList[0] as React.ReactElement).props.children[0]?.props?.children?.startsWith?.('- ') ? 'ul' : 'ol';
              groupedElements.push([React.createElement(listType, { key: `list-${index}`, className: 'list-disc list-inside my-2' }, currentList)]);
              currentList = [];
          }
          groupedElements.push([renderLine(line, index)]);
      }
  });

  if (currentList.length > 0) {
      const listType = (currentList[0] as React.ReactElement).props.children.startsWith?.('* ') || (currentList[0] as React.ReactElement).props.children.startsWith?.('- ') ? 'ul' : 'ol';
      groupedElements.push([React.createElement(listType, { key: 'list-final', className: 'list-disc list-inside my-2' }, currentList)]);
  }


  return <div className="prose prose-slate dark:prose-invert max-w-none">{groupedElements.flat()}</div>;
};

export default MarkdownRenderer;
