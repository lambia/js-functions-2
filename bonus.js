const isInArray = (haystack, needle) => {
  let found = false;

  for (let i = 0; !found && i < haystack.length; i++) {
    if (haystack[i] === needle) found = true;
  }

  return found;
}

const artisti = [
    'Dave Brucket',
    'Aretha Franklin',
    'Billie Eilish',
    'Alan Parsons',
    'Roger Waters',
    'Carl Orff',
    'Laura Branigan'
];

const isPresent = isInArray(artisti, 'Michele Salvemini');

console.log(isPresent); //false 