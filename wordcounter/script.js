const textInput = document.getElementById('text-input');
const wordCount = document.getElementById('word-count');
const charCount = document.getElementById('char-count');

textInput.addEventListener('input', () => {
  const text = textInput.value.trim();

 
  const words = text === '' ? 0 : text.split(/\s+/).filter(Boolean).length;

 
  const characters = textInput.value.length;

  wordCount.textContent = words;
  charCount.textContent = characters;

});

