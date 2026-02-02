'use client';

import { useEffect, useRef } from 'react';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';

interface QuillEditorProps {
  value: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

export default function QuillEditor({ value, onChange, placeholder = 'Write your content...' }: QuillEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const quillRef = useRef<Quill | null>(null);

  useEffect(() => {
    if (!editorRef.current || quillRef.current) return;

    // Initialize Quill
    const quill = new Quill(editorRef.current, {
      theme: 'snow',
      placeholder,
      modules: {
        toolbar: [
          [{ header: [1, 2, 3, false] }],
          ['bold', 'italic', 'underline', 'strike'],
          [{ list: 'ordered' }, { list: 'bullet' }],
          [{ indent: '-1' }, { indent: '+1' }],
          [{ align: [] }],
          ['link'],
          ['clean'],
        ],
      },
    });

    // Set initial content
    if (value) {
      quill.clipboard.dangerouslyPasteHTML(value);
    }

    // Listen for changes
    quill.on('text-change', () => {
      const html = quill.root.innerHTML;
      if (html !== value) {
        onChange(html);
      }
    });

    quillRef.current = quill;

    // Cleanup
    return () => {
      if (quillRef.current) {
        const toolbar = quillRef.current.getModule('toolbar');
        if (toolbar && toolbar.container) {
          toolbar.container.remove(); // Manually remove the toolbar element
        }
        quillRef.current = null;
      }
    };
  }, [placeholder]); // Included placeholder in dependency to react to changes

  
  // Update content when value prop changes externally
  useEffect(() => {
    if (quillRef.current && value !== quillRef.current.root.innerHTML) {
      const selection = quillRef.current.getSelection();
      quillRef.current.clipboard.dangerouslyPasteHTML(value);
      if (selection) {
        quillRef.current.setSelection(selection);
      }
    }
  }, [value]);


  return (

    

    <div className="quill-wrapper">
      <style>{`
        .quill-wrapper .ql-container {
          font-family: inherit;
        }
        .quill-wrapper .ql-editor {
          min-height: 250px;
          font-size: 14px;
        }
        .quill-wrapper .ql-toolbar {
          border-top-left-radius: 8px;
          border-top-right-radius: 8px;
          background-color: #f9fafb;
          border-color: #e5e7eb;
        }
        .quill-wrapper .ql-container {
          border-bottom-left-radius: 8px;
          border-bottom-right-radius: 8px;
          border-color: #e5e7eb;
        }
        .ql-snow .ql-picker {
          color: #374151;
        }
        .ql-snow .ql-stroke {
          stroke: #374151;
        }
        .ql-snow .ql-fill {
          fill: #374151;
        }
        .ql-toolbar.ql-snow .ql-picker-label:hover,
        .ql-toolbar.ql-snow .ql-picker-item:hover {
          color: #2563eb;
        }
        .ql-toolbar.ql-snow button:hover .ql-stroke,
        .ql-toolbar.ql-snow button:focus .ql-stroke,
        .ql-toolbar.ql-snow button.ql-active .ql-stroke {
          stroke: #2563eb;
        }
        .ql-toolbar.ql-snow button:hover .ql-fill,
        .ql-toolbar.ql-snow button:focus .ql-fill,
        .ql-toolbar.ql-snow button.ql-active .ql-fill {
          fill: #2563eb;
        }
      `}</style>
      <div ref={editorRef} />
    </div>
  );
}
