import "./App.css";

import { Icon } from "./index";
import { Button } from "./components/Button";

function App() {
  return (
    <main className="app">
      <h1 className="app__title">UI Kit / Button</h1>

      <section className="app__section">
        <h2 className="app__section-title">Variants</h2>

        <div className="app__row">
          <Button>Default</Button>
          <Button variant="outlined">Outlined</Button>
          <Button variant="text">Text</Button>
        </div>
      </section>

      <section className="app__section">
        <h2 className="app__section-title">Colors</h2>

        <div className="app__row">
          <Button>Default</Button>
          <Button color="accent">Accent</Button>
          <Button color="dark">Dark</Button>
          <Button color="success">Success</Button>
          <Button color="warning">Warning</Button>
          <Button color="danger">Danger</Button>
          <Button color="info">Info</Button>
          <Button color="neutral">Neutral</Button>
        </div>
      </section>

      <section className="app__section">
        <h2 className="app__section-title">Sizes</h2>

        <div className="app__row">
          <Button size="small">Small</Button>
          <Button>Medium</Button>
          <Button size="large">Large</Button>
        </div>
      </section>

      <section className="app__section">
        <h2 className="app__section-title">Radius</h2>

        <div className="app__row">
          <Button radius="default">Default radius</Button>
          <Button radius="rounded">Rounded</Button>
          <Button radius={4}>Custom radius</Button>
        </div>
      </section>

      <section className="app__section">
        <h2 className="app__section-title">Icons</h2>

        <div className="app__row">
          <Button variant="outlined" beforeIcon={<Icon />} />
          <Button variant="outlined" size="small" beforeIcon={<Icon />} />
          <Button variant="outlined" size="large" beforeIcon={<Icon />} />

          <Button size="small" beforeIcon={<Icon />}>
            С иконкой
          </Button>

          <Button beforeIcon={<Icon />} afterIcon={<Icon />}>
            С иконками
          </Button>

          <Button size="large" afterIcon={<Icon />}>
            С иконкой
          </Button>

          <Button beforeIcon={<Icon />} iconSpacing={16}>
            Большой gap
          </Button>
        </div>
      </section>

      <section className="app__section">
        <h2 className="app__section-title">Disabled</h2>

        <div className="app__row">
          <Button disabled>Disabled</Button>

          <Button variant="outlined" disabled>
            Disabled
          </Button>

          <Button variant="text" disabled>
            Disabled
          </Button>
        </div>
      </section>

      <section className="app__section">
        <h2 className="app__section-title">Loading</h2>

        <div className="app__row">
          <Button loading>Loading</Button>

          <Button loading color="accent">
            Отправить
          </Button>

          <Button loading variant="outlined">
            Загрузка
          </Button>

          <Button loading variant="text">
            Проверяем
          </Button>

          <Button loading beforeIcon={<Icon />}>
            Иконка скрыта
          </Button>

          <Button loading beforeIcon={<Icon />} />

          <Button loading radius="rounded">
            Rounded loading
          </Button>
        </div>
      </section>

      <section className="app__section">
        <h2 className="app__section-title">Full width</h2>

        <div className="app__full-width-wrapper">
          <Button fullWidth>Full width</Button>
        </div>
      </section>
    </main>
  );
}

export default App;
