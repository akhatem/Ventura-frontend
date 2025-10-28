// Comprehensive color palette with 100+ colors
const colorPalette = [
  // Grays & Blacks
  '#000000', '#1a1a1a', '#333333', '#4d4d4d', '#666666', '#808080', '#999999', '#b3b3b3', '#cccccc', '#e6e6e6',
  // Reds
  '#330000', '#660000', '#990000', '#cc0000', '#ff0000', '#ff3333', '#ff6666', '#ff9999', '#ffcccc', '#ffe6e6',
  // Dark Reds
  '#4d0000', '#800000', '#b30000', '#e60000', '#ff1a1a', '#ff4d4d', '#ff8080', '#ffb3b3', '#ffe0e0', '#fff0f0',
  // Oranges
  '#331a00', '#663300', '#994d00', '#cc6600', '#ff8000', '#ff9933', '#ffb366', '#ffcc99', '#ffe6cc', '#fff2e6',
  // Dark Oranges
  '#4d2600', '#804000', '#b35900', '#e67300', '#ff8c1a', '#ffa64d', '#ffbf80', '#ffd9b3', '#ffebe0', '#fff5f0',
  // Yellows
  '#333300', '#666600', '#999900', '#cccc00', '#ffff00', '#ffff33', '#ffff66', '#ffff99', '#ffffcc', '#ffffe6',
  // Golds
  '#4d4d00', '#808000', '#b3b300', '#e6e600', '#ffff1a', '#ffff4d', '#ffff80', '#ffffb3', '#ffffe0', '#fffff0',
  // Lime
  '#1a3300', '#336600', '#4d9900', '#66cc00', '#80ff00', '#99ff33', '#b3ff66', '#ccff99', '#e6ffcc', '#f0ffe6',
  // Greens
  '#003300', '#006600', '#009900', '#00cc00', '#00ff00', '#33ff33', '#66ff66', '#99ff99', '#ccffcc', '#e6ffe6',
  // Dark Greens
  '#004d00', '#008000', '#00b300', '#00e600', '#1aff1a', '#4dff4d', '#80ff80', '#b3ffb3', '#e0ffe0', '#f0fff0',
  // Teals
  '#003333', '#006666', '#009999', '#00cccc', '#00ffff', '#33ffff', '#66ffff', '#99ffff', '#ccffff', '#e6ffff',
  // Cyans
  '#004d4d', '#008080', '#00b3b3', '#00e6e6', '#1affff', '#4dffff', '#80ffff', '#b3ffff', '#e0ffff', '#f0ffff',
  // Light Blues
  '#001a33', '#003366', '#004d99', '#0066cc', '#0080ff', '#3399ff', '#66b3ff', '#99ccff', '#cce6ff', '#e6f2ff',
  // Blues
  '#000033', '#000066', '#000099', '#0000cc', '#0000ff', '#3333ff', '#6666ff', '#9999ff', '#ccccff', '#e6e6ff',
  // Dark Blues
  '#00004d', '#000080', '#0000b3', '#0000e6', '#1a1aff', '#4d4dff', '#8080ff', '#b3b3ff', '#e0e0ff', '#f0f0ff',
  // Purples
  '#1a0033', '#330066', '#4d0099', '#6600cc', '#8000ff', '#9933ff', '#b366ff', '#cc99ff', '#e6ccff', '#f2e6ff',
  // Deep Purples
  '#26004d', '#4d0080', '#7300b3', '#9900e6', '#b31aff', '#cc4dff', '#e080ff', '#f0b3ff', '#fae0ff', '#fdf0ff',
  // Pinks
  '#330033', '#660066', '#990099', '#cc00cc', '#ff00ff', '#ff33ff', '#ff66ff', '#ff99ff', '#ffccff', '#ffe6ff',
  // Magentas
  '#4d004d', '#800080', '#b300b3', '#e600e6', '#ff1aff', '#ff4dff', '#ff80ff', '#ffb3ff', '#ffe0ff', '#fff0ff',
  // Browns
  '#1a0d00', '#331a00', '#4d2600', '#663300', '#804000', '#995c00', '#b37700', '#cc9933', '#e6b366', '#f2d9b3'
];

export const quillModules = {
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
  ]
};

export const quillFormats = [
  'header',
  'font',
  'size',
  'bold',
  'italic',
  'underline',
  'strike',
  'blockquote',
  'list',
  'bullet',
  'indent',
  'align',
  'color',
  'background',
  'link',
  'image'
];
