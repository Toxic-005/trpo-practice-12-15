# Практическая работа №15. Погодный менеджер

Vue 3, Composition API и Open-Meteo. Проект запускается отдельно от учебного каталога. Требуется Node.js 22.18+ в ветке 22 или Node.js 24.12+.

```bash
git clone --branch weather-manager https://github.com/Toxic-005/trpo-practice-12-15.git
cd trpo-practice-12-15/weather-manager
npm ci
npm run dev
npm test
npm run build
```

Выберите город. Карточка покажет температуру, ветер и описание условий, а ниже появится прогноз на пять дней. Кнопка «Обновить прогноз» запрашивает актуальные данные и блокируется на время загрузки. В офлайн-режиме используется исходный сохранённый прогноз на три дня, общий для всех городов и явно обозначенный как демонстрационный.

| Исходный файл в `src/data` | Как используется |
|---|---|
| `cities.csv` | Шесть городов с координатами и часовыми поясами для выбора и HTTP-запроса |
| `api_fields.json` | Списки полей `current` и `daily` в запросе |
| `weather_codes.json` | Подписи погодных кодов. Для неизвестного кода показывается его номер |
| `mock_forecast.json` | Локальная демонстрация с тем же преобразованием ответа |

`CitySelector` отправляет выбор в `App`. `useWeather` управляет запросом и состояниями. `weatherApi.js` собирает URL, проверяет HTTP-статус и форму JSON. `CurrentWeather` и `ForecastList` отображают нормализованные данные.

### Запрос в Network

При выборе Москвы в DevTools → Network появляется запрос `GET` к Open-Meteo. Пример без параметров авторизации:

```text
https://api.open-meteo.com/v1/forecast?latitude=55.7558&longitude=37.6176&current=temperature_2m%2Cweather_code%2Cwind_speed_10m&daily=weather_code%2Ctemperature_2m_max%2Ctemperature_2m_min&timezone=Europe%2FMoscow&forecast_days=5
```

### Проверка

- Chromium: выбор города, параметры запроса, загрузка, блокировка повторного запроса, данные и время обновления.
- Chromium с контролируемыми ответами: недоступная сеть, HTTP 503, некорректный JSON, неполная структура, пустой прогноз и офлайн-режим без HTTP.
- Реальный запрос к Open-Meteo вернул прогноз на пять дней. Ответ успешно обработал тот же нормализатор, что используется в приложении.
- Семь автоматизированных тестов и production-сборка прошли.

[Документация Open-Meteo](https://open-meteo.com/en/docs).
