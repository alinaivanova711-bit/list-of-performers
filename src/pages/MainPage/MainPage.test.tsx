import { render } from '@testing-library/react';
import { MainPage } from './MainPage';

describe('Тест компонента MainPage', () => {
  test('Проверка корректного  отображения страницы', () => {
    const { container } = render(<MainPage/>)
    expect(container).toMatchSnapshot();
  })

})