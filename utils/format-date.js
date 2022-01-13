import { format } from 'date-fns';
import { enUS, de, ro , lt} from 'date-fns/locale'

const locales = {
  'en': enUS,
  'ro': ro,
  'de': de,
};

const FormatDate = function(locale = 'lt') {
  return function(dateIsoString) {
    const utcDate = new Date(dateIsoString);
    const localDate = new Date(utcDate.getUTCFullYear(), utcDate.getUTCMonth(), utcDate.getUTCDate(), 0, 0, 0);
    const formatedDate = format(localDate, 'P', { locale: locales[locale] ?? lt });
    return formatedDate;
  }
}

export default FormatDate