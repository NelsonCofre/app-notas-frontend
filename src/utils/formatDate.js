import { format } from "date-fns";
import { es } from "date-fns/locale";

const formatData = (dateString) => {
  const date = new Date(dateString);
  return format(date, "dd 'de' MMMM 'de' yyyy", { locale: es });
};

export default formatData;
