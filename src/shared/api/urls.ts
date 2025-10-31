const API_VESRION_1 = '/v1' as const;

const API_URL = import.meta.env.DEV
  ? '/api'
  : ('https://api.csb-admin.com/api' as const);

// авторизация
const API_AUTH = '/auth' as const;
export const API_AUTH_LOGIN =
  `${API_URL}${API_VESRION_1}${API_AUTH}/login` as const;
export const API_AUTH_LOGOUT =
  `${API_URL}${API_VESRION_1}${API_AUTH}/logout` as const;
export const API_AUTH_REFRESH =
  `${API_URL}${API_VESRION_1}{API_AUTH}/refresh` as const;

//дашборд
export const API_DASHBOARD = '/dashboard' as const;
export const API_DASHBOARD_SUMMARY =
  `${API_URL}${API_VESRION_1}${API_DASHBOARD}/summary` as const;
