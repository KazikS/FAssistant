export const debounce = <T>(ms: number, callback: (value: T) => void) => {
  let timeout: ReturnType<typeof setTimeout> | undefined;

  return function (value: T) {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      callback(value);
    }, ms);
  };
};

export const displayNumber = (value: number): string =>
  value.toLocaleString('ru-RU', { maximumFractionDigits: 20 });
