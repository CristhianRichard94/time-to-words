/* eslint-disable linebreak-style */
function getHoursInEnglishWords(hours) {
  switch (hours) {
    case 0:
      return 'midnight';
    case 1:
      return 'one';
    case 2:
      return 'two';
    case 3:
      return 'three';
    case 4:
      return 'four';
    case 5:
      return 'five';
    case 6:
      return 'six';
    case 7:
      return 'seven';
    case 8:
      return 'eight';
    case 9:
      return 'nine';
    case 10:
      return 'ten';
    case 11:
      return 'eleven';
    default:
      return 'midday';
  }
}
function getMinutesInEnglishWords(minutes) {
  switch (minutes) {
    case 0:
      return "o'clock";
    case 3:
      return 'three';
    case 11:
      return 'eleven';
    case 15:
      return 'quarter';
    case 27:
      return 'twenty seven';
    case 30:
      return 'half';
    default:
      return 'midday';
  }
}

// expecting time to be a string in the format like '8:15' or '12:30'
function convertTimeToWords(time) {
  if (time === '0:00') {
    return 'midnight';
  }

  if (time === '12:00') {
    return 'midday';
  }

  const [hours, minutes] = time.split(':');
  const hoursNumber = parseInt(hours, 10);
  const hoursMinutes = parseInt(minutes, 10);

  if (minutes <= 30) {
    const englishHours = getHoursInEnglishWords(hoursNumber);
    const englishMinutes = getMinutesInEnglishWords(hoursMinutes);
    return `${englishMinutes} past ${englishHours}`;
  }
  const englishHours = getHoursInEnglishWords(hoursNumber < 12 ? hoursNumber + 1 : 0);
  const englishMinutes = getMinutesInEnglishWords(60 - hoursMinutes);
  return `${englishMinutes} to ${englishHours}`;
}

module.exports = { convertTimeToWords };
