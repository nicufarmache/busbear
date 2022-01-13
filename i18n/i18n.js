const texts = {
  ro: {
    'Date of birth (YYYY-MM-DD)': 'Data nasterii (AAAA-LL-ZZ)',
    'Invalid Cerificate': 'Certificat invalid',
    'Empty certificate': 'Certificat gol',
    'Vaccination Cerificate': 'Certificat de vaccinare',
    'Test certificate': 'Certificat de testare',
    'Recovery certificate': 'Certificat de recuperare',
    'Complete since': 'Complet din data'
  },
}

const i18n = function(lang = 'ro') {
  return function(text) {
    if (texts?.[lang]?.[text]) return texts?.[lang]?.[text];
    return text;
  }
}

export default i18n;