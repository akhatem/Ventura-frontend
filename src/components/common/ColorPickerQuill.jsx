import { useState, useRef, useMemo } from 'react';
import { SketchPicker } from 'react-color';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import './ColorPickerQuill.css';

const colorPalette = [
  '#000000', '#e60000', '#ff9900', '#ffff00', '#008a00', '#0066cc', '#9933ff',
  '#ffffff', '#facccc', '#ffebcc', '#ffffcc', '#cce8cc', '#cce0f5', '#ebd6ff',
  '#bbbbbb', '#f06666', '#ffc266', '#ffff66', '#66b966', '#66a3e0', '#c285ff',
  '#888888', '#a10000', '#b26b00', '#b2b200', '#006100', '#0047b2', '#6b24b2',
];

function ColorPickerQuill({ value, onChange, formats, className }) {
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showBgColorPicker, setShowBgColorPicker] = useState(false);
  const [textColor, setTextColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [savedRange, setSavedRange] = useState(null);
  const quillRef = useRef(null);

  const modules = useMemo(() => ({
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      [{ 'font': [] }],
      [{ 'size': ['small', false, 'large', 'huge'] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }, { 'indent': '-1'}, { 'indent': '+1' }],
      [{ 'align': [] }],
      [{ 'color': colorPalette }, { 'background': colorPalette }],
      ['link', 'image'],
      ['clean']
    ],
    clipboard: {
      matchVisual: false
    }
  }), []);

  const handleTextColorClick = (e) => {
    e.preventDefault();
    if (quillRef.current) {
      const editor = quillRef.current.getEditor();
      const range = editor.getSelection(true);
      console.log('Saved range for text color:', range);
      setSavedRange(range);
    }
    setShowColorPicker(prev => !prev);
    setShowBgColorPicker(false);
  };

  const handleBgColorClick = (e) => {
    e.preventDefault();
    if (quillRef.current) {
      const editor = quillRef.current.getEditor();
      const range = editor.getSelection(true);
      console.log('Saved range for bg color:', range);
      setSavedRange(range);
    }
    setShowBgColorPicker(prev => !prev);
    setShowColorPicker(false);
  };

  const applyTextColor = (color) => {
    console.log('Applying text color:', color.hex, 'to range:', savedRange);
    setTextColor(color.hex);
    if (quillRef.current) {
      const editor = quillRef.current.getEditor();
      const range = savedRange || editor.getSelection(true) || { index: 0, length: 0 };

      if (range && range.length > 0) {
        console.log('Formatting text from', range.index, 'length', range.length);
        editor.formatText(range.index, range.length, 'color', color.hex);
      } else if (range) {
        console.log('Setting format for next input');
        editor.format('color', color.hex);
      }

      // Trigger onChange to save the changes
      onChange(editor.root.innerHTML);
    }
  };

  const applyBgColor = (color) => {
    console.log('Applying bg color:', color.hex, 'to range:', savedRange);
    setBgColor(color.hex);
    if (quillRef.current) {
      const editor = quillRef.current.getEditor();
      const range = savedRange || editor.getSelection(true) || { index: 0, length: 0 };

      if (range && range.length > 0) {
        console.log('Formatting background from', range.index, 'length', range.length);
        editor.formatText(range.index, range.length, 'background', color.hex);
      } else if (range) {
        console.log('Setting background format for next input');
        editor.format('background', color.hex);
      }

      // Trigger onChange to save the changes
      onChange(editor.root.innerHTML);
    }
  };

  return (
    <div className="color-picker-quill-wrapper">
      <div className="custom-color-buttons">
        <button
          type="button"
          className="color-btn"
          onClick={handleTextColorClick}
        >
          <span style={{ color: textColor }}>A</span> Text Color
        </button>
        <button
          type="button"
          className="color-btn"
          onClick={handleBgColorClick}
        >
          <span style={{ backgroundColor: bgColor, padding: '2px 8px' }}>Bg</span> Background
        </button>
      </div>

      {showColorPicker && (
        <div className="sketch-picker-popover">
          <div className="sketch-picker-cover" onClick={() => setShowColorPicker(false)} />
          <div style={{
            position: 'relative',
            zIndex: 10002,
            background: 'white',
            padding: '10px',
            borderRadius: '4px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
          }}>
            <SketchPicker
              color={textColor}
              onChange={(color) => setTextColor(color.hex)}
              onChangeComplete={applyTextColor}
            />
            <button
              type="button"
              onClick={() => {
                applyTextColor({ hex: textColor });
                setShowColorPicker(false);
              }}
              style={{
                marginTop: '10px',
                width: '100%',
                padding: '8px',
                background: '#1976d2',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Apply Color
            </button>
          </div>
        </div>
      )}

      {showBgColorPicker && (
        <div className="sketch-picker-popover" style={{ left: '150px' }}>
          <div className="sketch-picker-cover" onClick={() => setShowBgColorPicker(false)} />
          <div style={{
            position: 'relative',
            zIndex: 10002,
            background: 'white',
            padding: '10px',
            borderRadius: '4px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
          }}>
            <SketchPicker
              color={bgColor}
              onChange={(color) => setBgColor(color.hex)}
              onChangeComplete={applyBgColor}
            />
            <button
              type="button"
              onClick={() => {
                applyBgColor({ hex: bgColor });
                setShowBgColorPicker(false);
              }}
              style={{
                marginTop: '10px',
                width: '100%',
                padding: '8px',
                background: '#1976d2',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Apply Color
            </button>
          </div>
        </div>
      )}

      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={value || ''}
        onChange={onChange}
        modules={modules}
        formats={formats}
        className={className}
      />
    </div>
  );
}

export default ColorPickerQuill;
