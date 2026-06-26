import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const groups = [
  { label: 'Сегодня', name: 'Поток A', students: 18, color: '#5b7cfa' },
  { label: 'Сегодня', name: 'Поток B', students: 20, color: '#7c3aed' },
  { label: 'Завтра', name: 'Поток C', students: 16, color: '#06b6d4' },
  { label: 'Завтра', name: 'Поток D', students: 19, color: '#0ea5e9' },
  { label: 'Послезавтра', name: 'Поток E', students: 14, color: '#f97316' },
  { label: 'Послезавтра', name: 'Поток F', students: 20, color: '#ef4444' },
];

const orders = [
  { school: 'Алгоритмика', ordered: 10, supplied: 10, priority: 'закрыта' },
  { school: 'Kodland', ordered: 10, supplied: 7, priority: 'средний' },
  { school: 'Учи.Дома', ordered: 10, supplied: 5, priority: 'высокий' },
  { school: 'Skysmart', ordered: 10, supplied: 0, priority: 'критичный' },
  { school: 'Фоксфорд', ordered: 10, supplied: 8, priority: 'низкий' },
  { school: 'GeekBrains', ordered: 10, supplied: 10, priority: 'закрыта' },
  { school: 'Яндекс Практикум', ordered: 10, supplied: 6, priority: 'средний' },
  { school: 'Сириус.Курсы', ordered: 10, supplied: 7, priority: 'средний' },
  { school: 'Тетрика', ordered: 10, supplied: 5, priority: 'высокий' },
  { school: 'Easycode', ordered: 10, supplied: 3, priority: 'высокий' },
  { school: 'Квантастика', ordered: 10, supplied: 0, priority: 'критичный' },
];

const team = [
  { name: 'Анна Морозова', role: 'Руководитель потока', load: 92, closed: 18 },
  { name: 'Илья Крылов', role: 'Координатор школ', load: 76, closed: 14 },
  { name: 'Мария Волкова', role: 'Методист', load: 84, closed: 16 },
  { name: 'Денис Соколов', role: 'Аккаунт-менеджер', load: 68, closed: 11 },
];

const settings = [
  { title: 'Уведомления о недопоставке', value: 'Включены' },
  { title: 'Лимит группы', value: '20 человек' },
  { title: 'Автообновление статусов', value: 'Каждые 15 минут' },
  { title: 'Режим демо-доступа', value: 'Активен' },
];

const tabs = [
  { id: 'home', label: 'Главная' },
  { id: 'orders', label: 'Заказы' },
  { id: 'analytics', label: 'Аналитика' },
  { id: 'schools', label: 'Школы' },
  { id: 'team', label: 'Команда' },
  { id: 'settings', label: 'Настройки' },
];

function LoginScreen({ onLogin }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');

  return (
    <main className="login-screen minimal">
      <section className="login-card minimal">
        <div className="login-brand">
          <div className="brand-mark small">CRM</div>
          <div>
            <strong>Центр IT карьеры</strong>
            <span>Вход в личный кабинет</span>
          </div>
        </div>

        <form
          className="login-form"
          onSubmit={(event) => {
            event.preventDefault();
            onLogin();
          }}
        >
          <input
            value={login}
            onChange={(event) => setLogin(event.target.value)}
            placeholder="Логин"
            autoComplete="username"
          />
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Пароль"
            type="password"
            autoComplete="current-password"
          />
          <button type="submit">Войти</button>
        </form>
      </section>
    </main>
  );
}

function StatCard({ title, value, detail, tone, trend }) {
  return (
    <article className={`stat-card ${tone}`}>
      <div className="stat-card-top">
        <span>{title}</span>
        {trend && <em>{trend}</em>}
      </div>
      <strong>{value}</strong>
      <p>{detail}</p>
    </article>
  );
}

function Donut({ value, total, label }) {
  const percent = Math.round((value / total) * 100);

  return (
    <div className="donut" style={{ '--percent': `${percent}%` }}>
      <div>
        <strong>{percent}%</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

function MiniBars({ values }) {
  return (
    <div className="mini-bars">
      {values.map((value, index) => (
        <span key={`${value}-${index}`} style={{ height: `${value}%` }} />
      ))}
    </div>
  );
}

function getOrderTotals() {
  return orders.reduce(
    (acc, order) => {
      acc.ordered += order.ordered;
      acc.supplied += order.supplied;
      acc.left += order.ordered - order.supplied;
      acc.closed += order.ordered === order.supplied ? 1 : 0;
      return acc;
    },
    { ordered: 0, supplied: 0, left: 0, closed: 0 },
  );
}

function HomePage() {
  const summary = useMemo(() => {
    const byLabel = groups.reduce((acc, group) => {
      acc[group.label] = (acc[group.label] || 0) + group.students;
      return acc;
    }, {});

    return {
      today: byLabel['Сегодня'],
      tomorrow: byLabel['Завтра'],
      afterTomorrow: byLabel['Послезавтра'],
      occupancy: groups.reduce((sum, group) => sum + group.students, 0),
      capacity: groups.length * 20,
    };
  }, []);
  const totalTraining = summary.occupancy;

  return (
    <section className="page">
      <div className="stats-grid">
        <StatCard title="Статистика отдела" value={totalTraining} detail="МВУ в обучении во всех потоках" tone="blue" trend="+12%" />
        <StatCard title="Месяц" value="218" detail="План выпуска подготовленных МВУ" tone="cyan" trend="план" />
        <StatCard title="Неделя" value="53" detail="Ближайшая поставка по школам" tone="orange" trend="в работе" />
      </div>

      <div className="dashboard-grid">
        <article className="panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Заполнение</p>
              <h3>Группы по потокам</h3>
            </div>
            <Donut value={summary.occupancy} total={summary.capacity} label="занято" />
          </div>

          <div className="group-list">
            {groups.map((group) => (
              <div className="group-row" key={group.name}>
                <div>
                  <strong>{group.name}</strong>
                  <span>{group.label}</span>
                </div>
                <div className="progress-wrap">
                  <div className="progress">
                    <span style={{ width: `${(group.students / 20) * 100}%`, background: group.color }} />
                  </div>
                  <b>{group.students}/20</b>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel priority-panel">
          <p className="eyebrow">Фокус отдела</p>
          <h3>Кого закрываем в первую очередь</h3>
          <div className="priority-list">
            {orders
              .filter((order) => order.ordered > order.supplied)
              .sort((a, b) => b.ordered - b.supplied - (a.ordered - a.supplied))
              .slice(0, 4)
              .map((order) => {
                const left = order.ordered - order.supplied;
                const percent = (order.supplied / order.ordered) * 100;

                return (
                  <div className="priority-row" key={order.school}>
                    <div>
                      <strong>{order.school}</strong>
                      <span>Осталось поставить {left} МВУ</span>
                    </div>
                    <div className="priority-progress">
                      <div className="progress">
                        <span style={{ width: `${percent}%` }} />
                      </div>
                      <b>{order.supplied}/{order.ordered}</b>
                    </div>
                  </div>
                );
              })}
          </div>
        </article>
      </div>
    </section>
  );
}

function OrdersPage() {
  const totals = getOrderTotals();

  return (
    <section className="page">
      <div className="stats-grid orders-stats">
        <StatCard title="Всего заказано" value={totals.ordered} detail="МВУ по активным договорам" tone="blue" />
        <StatCard title="Поставлено" value={totals.supplied} detail="Готовые менеджеры переданы школам" tone="green" />
        <StatCard title="Осталось" value={totals.left} detail="Места еще нужно закрыть" tone="orange" />
      </div>

      <article className="panel">
        <div className="panel-head compact">
          <div>
            <p className="eyebrow">Воронка заказов</p>
            <h3>Школы и остаток по МВУ</h3>
          </div>
          <span className="closed-pill">Закрыто школ: {totals.closed}</span>
        </div>

        <div className="orders-list">
          {orders.map((order) => {
            const left = order.ordered - order.supplied;
            const percent = (order.supplied / order.ordered) * 100;
            const status = left === 0 ? 'Закрыта' : `Осталось ${left} МВУ`;

            return (
              <div className={`order-row ${left === 0 ? 'closed' : ''}`} key={order.school}>
                <div className="school-cell">
                  <div className="school-logo">{order.school.slice(0, 1)}</div>
                  <div>
                    <strong>{order.school}</strong>
                    <span>{status}</span>
                  </div>
                </div>
                <div className="order-metrics">
                  <span>Заказано <b>{order.ordered}</b></span>
                  <span>Поставлено <b>{order.supplied}</b></span>
                  <span>Осталось <b>{left}</b></span>
                </div>
                <div className="order-progress">
                  <div className="progress">
                    <span style={{ width: `${percent}%` }} />
                  </div>
                  <b>{Math.round(percent)}%</b>
                </div>
              </div>
            );
          })}
        </div>
      </article>
    </section>
  );
}

function AnalyticsPage() {
  const totals = getOrderTotals();
  const conversion = Math.round((totals.supplied / totals.ordered) * 100);

  return (
    <section className="page">
      <div className="stats-grid">
        <StatCard title="Конверсия поставки" value={`${conversion}%`} detail="От общего объема заказов" tone="blue" />
        <StatCard title="Средняя загрузка группы" value="89%" detail="По ближайшим потокам" tone="green" />
        <StatCard title="Риск недопоставки" value={totals.left} detail="МВУ в открытых заказах" tone="orange" />
      </div>

      <div className="dashboard-grid">
        <article className="panel">
          <div className="panel-head compact">
            <div>
              <p className="eyebrow">Динамика</p>
              <h3>Поставка по неделям</h3>
            </div>
          </div>
          <MiniBars values={[42, 58, 51, 73, 66, 88, 79, 94]} />
        </article>

        <article className="panel">
          <p className="eyebrow">Качество</p>
          <h3>Сводка по процессу</h3>
          <div className="metric-list">
            <div><span>Закрытые школы</span><b>{totals.closed}</b></div>
            <div><span>Активные школы</span><b>{orders.length - totals.closed}</b></div>
            <div><span>Свободная емкость потоков</span><b>13</b></div>
            <div><span>Приоритетные заявки</span><b>2</b></div>
          </div>
        </article>
      </div>
    </section>
  );
}

function SchoolsPage() {
  return (
    <section className="page">
      <div className="schools-grid">
        {orders.map((order) => {
          const left = order.ordered - order.supplied;
          return (
            <article className={`school-card ${left === 0 ? 'closed' : ''}`} key={order.school}>
              <div className="school-card-head">
                <div className="school-logo">{order.school.slice(0, 1)}</div>
                <span>{left === 0 ? 'закрыта' : order.priority}</span>
              </div>
              <h3>{order.school}</h3>
              <div className="metric-list compact">
                <div><span>Заказано</span><b>{order.ordered}</b></div>
                <div><span>Поставлено</span><b>{order.supplied}</b></div>
                <div><span>Осталось</span><b>{left}</b></div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function TeamPage() {
  return (
    <section className="page">
      <div className="team-grid">
        {team.map((member) => (
          <article className="panel person-card" key={member.name}>
            <div className="avatar">{member.name.split(' ').map((part) => part[0]).join('')}</div>
            <div>
              <h3>{member.name}</h3>
              <p className="muted">{member.role}</p>
            </div>
            <div className="metric-list compact">
              <div><span>Загрузка</span><b>{member.load}%</b></div>
              <div><span>Закрыто МВУ</span><b>{member.closed}</b></div>
            </div>
            <div className="progress">
              <span style={{ width: `${member.load}%` }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SettingsPage() {
  return (
    <section className="page">
      <article className="panel settings-panel">
        {settings.map((item) => (
          <div className="settings-row" key={item.title}>
            <div>
              <strong>{item.title}</strong>
              <span>Системный параметр</span>
            </div>
            <b>{item.value}</b>
          </div>
        ))}
      </article>
    </section>
  );
}

function CurrentPage({ activeTab }) {
  const pages = {
    home: <HomePage />,
    orders: <OrdersPage />,
    analytics: <AnalyticsPage />,
    schools: <SchoolsPage />,
    team: <TeamPage />,
    settings: <SettingsPage />,
  };

  return pages[activeTab];
}

function WorkspaceHeader({ activeTab }) {
  const currentTab = tabs.find((tab) => tab.id === activeTab);

  return (
    <header className="workspace-header">
      <div>
        <span>Раздел</span>
        <strong>{currentTab.label}</strong>
      </div>
      <div className="status-chip">Данные обновлены</div>
    </header>
  );
}

function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark small">CRM</div>
        <div>
          <strong>Центр IT карьеры</strong>
          <span>CRM поставки МВУ</span>
        </div>
      </div>

      <nav>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={activeTab === tab.id ? 'active' : ''}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <span>Конверсия поставки</span>
        <strong>72%</strong>
      </div>
    </aside>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <main className="app-shell">
      <section className="workspace">
        <WorkspaceHeader activeTab={activeTab} />
        <CurrentPage activeTab={activeTab} />
      </section>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
