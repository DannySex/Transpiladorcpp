export const pares = [
  { cs: 'var ',                 cpp: 'auto ' },
  { cs: 'static ',              cpp: '' },
  { cs: 'catch (Exception e)',  cpp: 'catch (const std::exception& e)' },
  { cs: 'throw new Exception(', cpp: 'throw std::runtime_error(' },
  { cs: 'e.Message',            cpp: 'e.what()' },
];