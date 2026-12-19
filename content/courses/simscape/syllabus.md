---
title: "Силабус"
description: "Передумови, програмне забезпечення, структура курсу й формат уроків."
weight: 10
---

## Мета курсу

Навчитися будувати, перевіряти й розвивати фізичні моделі в Simscape: від одного електричного кола до багатодоменної моделі інструмента, з'єднаної з системою керування в Simulink.

## Передумови

- базова робота в MATLAB і Simulink: відкрити модель, додати блок, запустити симуляцію;
- шкільна фізика: закон Ома, другий закон Ньютона, теплопровідність.

## Програмне забезпечення

Потрібні MATLAB, Simulink і Simscape. Для модуля 3 знадобляться Simscape Electrical і Simscape Driveline, для необов'язкового уроку 13 — Simscape Multibody. Усі ці продукти є в MATLAB Online за ліцензією оригінального курсу на Coursera.

## Файли курсу

Готові моделі й скрипти MathWorks роздає через MATLAB Drive. Посилання-запрошення є в читанні «Course Files» оригінального курсу (потрібен обліковий запис MathWorks).

1. Відкрийте посилання й натисніть **Add to My Files** (англ. додати до моїх файлів) → **Copy Folder** (англ. копіювати папку).
2. Якщо MATLAB встановлено на комп'ютері, поставте **MATLAB Connector for MATLAB Drive**. У MATLAB Online цей крок не потрібен.
3. У MATLAB відкрийте папку `Designing and Simulating Physical Systems`, клацніть правою кнопкою → **Add to Path** (англ. додати до шляху) → **Selected Folders and Subfolders** (англ. вибрані папки й підпапки).
4. Виконайте в Command Window (англ. командне вікно) `savepath`, щоб шлях зберігся.

Що лежить у папці і де це знадобиться:

| Папка | Файли | Урок |
|---|---|---|
| Module 2 | `massSpringDamper.slx`, `gearMechanism.slx`, `heatLoss.slx`, `heatLossParameters.m` | [Урок 5](/courses/simscape/lectures/05-single-domain/), [практична 1](/courses/simscape/assignments/01-explore-single-domain/) |
| Module 2 | `actuatorParameters_GL.m` (у відео — `actuatorParams.m`) | [Урок 7](/courses/simscape/lectures/07-hydraulic-lift/) |
| Module 3 → Broken model | `ComponentizedModel_GL.slx`, `DC_Motor_GL.slx`, `Gears_GL.slx`, `Crank_Slider_GL.slx` | [Урок 9](/courses/simscape/lectures/09-troubleshooting/) |
| Module 4 | `heatLoss_GL.slx`, `heatLossParameters_GL.m` | [Урок 12](/courses/simscape/lectures/12-thermostat/) |
| Module 4 → Reciprocating Saw Heat Project | `ReciprocatingSawModelHeatProjectStart.slx`, `GearsHeatProject.slx`, `CrankSliderHeatProject.slx` | [Фінальний проєкт](/courses/simscape/assignments/02-final-project/) |

Решту моделей (RLC-коло, фільтр, пилу, підйомник) ви будуєте з нуля за уроками.

## Структура

| Модуль | Уроки | Про що |
|---|---|---|
| 1. Вступ до Simscape | 1–3 | перша модель, датчики, перегляд і порівняння результатів |
| 2. Моделювання фізичних систем | 4–7 | змінні through (англ. потокові) і across (англ. потенціальні), механіка, тепло, гідравліка, багатодоменна модель пили |
| 3. Вища точність | 8–10 | підсистеми й маски, пошук несправностей, вибір рівня деталізації |
| 4. Інтеграція з Simulink | 11–13 | перетворювачі сигналів, алгебраїчні петлі, термостат, багатотільна механіка |
| Завершення | 14 | підсумок курсу |

Окремо є дві практичні роботи: дослідження однодоменних моделей (після уроку 5) і фінальний проєкт (після модуля 4).

## Формат уроку

1. **Відео** українською.
2. **Конспект-гайд:** покрокові дії зі скріншотами з відео.
3. **Завдання** для самостійної роботи з підказками й відповідями під спойлером.
4. **Тест модуля** в останньому уроці кожного модуля: 7–8 питань із поясненнями.

## Рекомендований темп

Один модуль на тиждень. Найбільші практичні уроки (7 і 9) займають близько години разом із повторенням кроків у MATLAB.
