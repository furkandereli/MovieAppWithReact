export function IsEmail(value) {
  var re = /\S+@\S+\.\S+/;
  return re.test(value);
}

export function IsNotEmpty(value) {
  return value.trim() != "";
}

export function hasMinLength(value, minLength) {
  return value.length >= minLength;
}

export function isEquals(value, valueToCompare) {
  return value === valueToCompare;
}
