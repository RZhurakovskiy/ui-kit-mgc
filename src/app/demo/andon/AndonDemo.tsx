'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ThemeMenu } from '@/components/ThemeMenu';
import { Icon, Logo } from '@/kit';
import {
  createAndonDemoData, DEMO_DEFAULT_DATE, DEMO_TIME_ZONE, getDemoDate, getDowntimeMinutes, summarizeRuns,
  type DemoData, type DowntimeEvent, type DowntimeType, type ModelRun, type Shift, type Totals,
} from './andonDemoData';
import styles from './andon.module.css';

type View = 'overview' | 'layout' | 'workplace' | 'master' | 'shift';
type StopFilter = 'all' | DowntimeType;

const classicOrigin = (process.env.NEXT_PUBLIC_ANDON_CLASSIC_URL || 'http://127.0.0.1:8082').replace(/\/+$/, '');
const classicWorkplace = '/LayoutsList/WorkPlaceList/OperatorWorkPlace';
const dateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', timeZone: DEMO_TIME_ZONE });
const timeFormat = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit', timeZone: DEMO_TIME_ZONE });
const numberFormat = new Intl.NumberFormat('ru-RU');
const dateLabel = (value: string) => dateFormat.format(new Date(value));
const timeLabel = (value: string) => timeFormat.format(new Date(value));
const shiftLabel = (shift: Shift) => 'Смена ' + shift.number + ' · ' + dateLabel(shift.start);
const stopTone = { planned: 'info', unplanned: 'warn', emergency: 'err' };

function ClassicLink({ path, label }: { path: string; label: string }) {
  return <a className="mg-btn mg-btn--ghost" href={classicOrigin + path} target="_blank" rel="noopener">
    {label} <Icon name="external" />
  </a>;
}

function ShiftBadge({ shift }: { shift: Shift }) {
  return <span className="mg-badge" data-dot data-tone={shift.status === 'open' ? 'ok' : undefined}>
    {shift.status === 'open' ? 'Открыта' : 'Завершена'}
  </span>;
}

function TotalsPanel({ totals }: { totals: Totals }) {
  const values = [
    { title: 'План', value: totals.planned, unit: 'шт.' },
    { title: 'Произведено', value: totals.input, unit: 'шт.' },
    { title: 'Годные', value: totals.good, unit: 'шт.', tone: 'ok' },
    { title: 'Брак', value: totals.scrap, unit: 'шт.', tone: 'err' },
    { title: 'Доработка', value: totals.rework, unit: 'шт.', tone: 'warn' },
    { title: 'Простои', value: totals.stopMinutes, unit: 'мин' },
  ];
  return <dl className={styles.metrics}>
    {values.map(({ title, value, unit, tone }) => <div key={title} className="mg-glass-1">
      <dt>{title}</dt>
      <dd data-tone={tone}>{numberFormat.format(value)} <small>{unit}</small></dd>
    </div>)}
  </dl>;
}

function StopRows({ data, events }: { data: DemoData; events: DowntimeEvent[] }) {
  if (!events.length) return <p className={styles.empty}>Простоев в этой выборке нет.</p>;
  return <ul className={styles.events}>
    {events.map((event) => <li key={event.id}>
      <div>
        <span className="mg-badge" data-tone={stopTone[event.type]}>{data.downtimeTypes.find((type) => type.id === event.type)?.title}</span>
        <strong>{event.title}</strong>
        <small>{timeLabel(event.start)} — {event.end ? timeLabel(event.end) : 'продолжается'}</small>
      </div>
      <span className={styles.eventValue}>{getDowntimeMinutes(event, data.now)} мин</span>
    </li>)}
  </ul>;
}

function QualityRows({ data, runs }: { data: DemoData; runs: ModelRun[] }) {
  const ids = new Set(runs.map((run) => run.id));
  const events = data.qualityEvents.filter((event) => ids.has(event.runId));
  if (!events.length) return <p className={styles.empty}>Дефектов в этой выборке нет.</p>;
  return <ul className={styles.events}>
    {events.map((event) => {
      const run = runs.find((item) => item.id === event.runId);
      const model = data.vehicleModels.find((item) => item.id === run?.modelId);
      return <li key={event.id}>
        <div>
          <span className="mg-badge" data-tone={event.kind === 'scrap' ? 'err' : 'warn'}>{event.kind === 'scrap' ? 'Брак' : 'Доработка'}</span>
          <strong>{event.title}</strong>
          <small>{model?.title} · {timeLabel(event.at)}</small>
        </div>
        <span className={styles.eventValue}>{event.quantity} шт.</span>
      </li>;
    })}
  </ul>;
}

export function AndonDemo() {
  const [date, setDate] = useState(DEMO_DEFAULT_DATE);
  const data = useMemo(() => createAndonDemoData(date), [date]);
  const [view, setView] = useState<View>('overview');
  const [layoutId, setLayoutId] = useState(data.layouts[0].id);
  const [workstationId, setWorkstationId] = useState(data.workstations[0].id);
  const [shiftId, setShiftId] = useState<number | null>(null);
  const [modelRunId, setModelRunId] = useState<number | null>(null);
  const [filter, setFilter] = useState<StopFilter>('all');
  const heading = useRef<HTMLHeadingElement>(null);
  const focusHeading = useRef(false);

  useEffect(() => setDate(getDemoDate()), []);
  useEffect(() => {
    if (focusHeading.current) {
      heading.current?.focus();
      focusHeading.current = false;
    }
  }, [view, layoutId, workstationId, shiftId]);

  const layout = data.layouts.find((item) => item.id === layoutId)!;
  const workstation = data.workstations.find((item) => item.id === workstationId)!;
  const stations = data.workstations.filter((item) => item.layoutId === layout.id);
  const shifts = data.shifts.filter((item) => item.workstationId === workstation.id).reverse();
  const shift = (view === 'shift' ? shifts.find((item) => item.id === shiftId) : undefined) ?? shifts[0];
  const runs = data.modelRuns.filter((run) => run.shiftId === shift.id);
  const selectedRuns = modelRunId == null ? runs : runs.filter((run) => run.id === modelRunId);
  const events = data.downtimeEvents.filter((event) => selectedRuns.some((run) => run.id === event.runId));
  const filteredEvents = filter === 'all' ? events : events.filter((event) => event.type === filter);
  const incident = data.downtimeEvents.find((event) => event.end === null);
  const incidentRun = data.modelRuns.find((run) => run.id === incident?.runId);
  const incidentShift = data.shifts.find((item) => item.id === incidentRun?.shiftId);
  const incidentStation = data.workstations.find((item) => item.id === incidentShift?.workstationId);
  const incidentLayout = data.layouts.find((item) => item.id === incidentShift?.layoutId);

  function navigate(next: View) {
    if (next === view) return;
    if (next !== 'shift') {
      setModelRunId(null);
      setFilter('all');
    }
    focusHeading.current = true;
    setView(next);
  }

  function selectLayout(id: number) {
    setLayoutId(id);
    setWorkstationId(data.workstations.find((station) => station.layoutId === id)!.id);
    setShiftId(null);
    setModelRunId(null);
    setFilter('all');
    navigate('layout');
  }

  function selectWorkstation(id: number) {
    setWorkstationId(id);
    setShiftId(null);
    setModelRunId(null);
    setFilter('all');
    navigate('workplace');
  }

  function selectShift(id: number) {
    setShiftId(id);
    setModelRunId(null);
    setFilter('all');
    navigate('shift');
  }

  function showIncident() {
    if (!incidentShift) return;
    setLayoutId(incidentShift.layoutId);
    setWorkstationId(incidentShift.workstationId);
    setShiftId(incidentShift.id);
    setModelRunId(null);
    setFilter('all');
    navigate('workplace');
  }

  function reset() {
    setLayoutId(data.layouts[0].id);
    setWorkstationId(data.workstations[0].id);
    setShiftId(null);
    setModelRunId(null);
    setFilter('all');
    navigate('overview');
  }

  const screenTitle = view === 'overview' ? 'Обзор производства' : view === 'layout' ? layout.title
    : view === 'workplace' ? workstation.title : view === 'master' ? 'Отчёт мастера' : shiftLabel(shift);

  return <div className={styles.app}>
    <a className={styles.skip} href="#andon-main">К содержимому</a>
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/examples" className={styles.brand} aria-label="MGC‑UI · Примеры">
          <Logo height={19} /><span>Андон</span>
        </Link>
        <div className={styles.headerActions}>
          <button type="button" className="mg-btn mg-btn--ghost" onClick={reset}>Сбросить показ</button>
          <ThemeMenu />
        </div>
      </div>
    </header>

    <main id="andon-main" tabIndex={-1} className={styles.main}>
      {view !== 'overview' && <nav aria-label="Путь к экрану" className={styles.crumbs}>
        <button type="button" onClick={() => navigate('overview')}>Производство</button>
        <Icon name="chevron-right" />
        {view === 'layout' ? <span>{layout.title}</span> : <>
          <button type="button" onClick={() => navigate('layout')}>{layout.title}</button><Icon name="chevron-right" />
          {view === 'workplace' ? <span>{workstation.title}</span>
            : <button type="button" onClick={() => navigate('workplace')}>{workstation.title}</button>}
        </>}
      </nav>}

      <div className={styles.titleRow}>
        <div>
          {view === 'overview' && <p className={styles.context}><Icon name="factory" /> Демо автомобильного производства</p>}
          <h1 ref={heading} tabIndex={-1}>{screenTitle}</h1>
          {view === 'layout' && <p className={styles.muted}>{layout.description}</p>}
          {view === 'master' && <p className={styles.muted}>{workstation.title} · история смен</p>}
          {view === 'workplace' && <p className={styles.muted}>{shiftLabel(shift)} · {data.people.find((person) => person.id === shift.masterId)?.fullname}</p>}
          {view === 'shift' && <p className={styles.muted}>{workstation.title} · {timeLabel(shift.start)}–{timeLabel(shift.end)} · {data.people.find((person) => person.id === shift.masterId)?.fullname}</p>}
        </div>
        <div className={styles.actions}>
          {view === 'overview' && <span className="mg-badge"><Icon name="clock" /> {dateLabel(data.now)} · {timeLabel(data.now)} МСК</span>}
          {view === 'layout' && <ClassicLink path={'/LayoutsList/ChoosenLayout/' + layoutId} label="Табло в старом UI" />}
          {view === 'workplace' && <>
            <ClassicLink path={classicWorkplace + '/ProductionPanel/' + workstationId} label="Участок в старом UI" />
            <button type="button" className="mg-btn mg-btn--primary" onClick={() => navigate('master')}>Отчёт мастера <Icon name="arrow-right" /></button>
          </>}
          {view === 'master' && <ClassicLink path={classicWorkplace + '/MasterReport/' + workstationId} label="Отчёт в старом UI" />}
          {view === 'shift' && <>
            <button type="button" className="mg-btn mg-btn--ghost" onClick={() => navigate('master')}>Отчёт мастера</button>
            <ClassicLink path={classicWorkplace + '/MasterReport/ShiftInterface/' + shift.id} label="Смена в старом UI" />
          </>}
        </div>
      </div>

      {view === 'overview' && <>
        {incident && <section className={styles.incident} aria-label="Активная авария">
          <span className={styles.incidentIcon}><Icon name="alert-triangle" /></span>
          <div>
            <span className="mg-badge" data-tone="err" data-dot>Активная авария</span>
            <h2>{incident.title}</h2>
            <p>{incidentLayout?.title} · {incidentStation?.title}</p>
          </div>
          <strong>{getDowntimeMinutes(incident, data.now)} <small>мин</small></strong>
          <button type="button" className="mg-btn mg-btn--primary" onClick={showIncident}>Показать аварию <Icon name="arrow-right" /></button>
        </section>}
        <section aria-labelledby="layouts-heading">
          <div className={styles.sectionTitle}><h2 id="layouts-heading">Лейауты</h2><p>{data.layouts.length} лейаутов · {data.workstations.length} участков</p></div>
          <div className={styles.layoutGrid}>
            {data.layouts.map((item) => <button type="button" key={item.id} className={'mg-glass-1 ' + styles.layoutCard} onClick={() => selectLayout(item.id)}>
              <span className={styles.diagram} aria-hidden="true"><i /><i /><i /></span>
              <span className={styles.cardTitle}>{item.title}<Icon name="arrow-right" /></span>
              <span className={styles.muted}>{item.description}</span>
              <span className="mg-badge" data-dot data-tone={incidentLayout?.id === item.id ? 'err' : 'ok'}>
                {incidentLayout?.id === item.id ? 'Авария на участке' : 'Участки в работе'}
              </span>
            </button>)}
          </div>
        </section>
      </>}

      {view === 'layout' && <section className={'mg-glass-1 ' + styles.panel} aria-labelledby="stations-heading">
        <h2 id="stations-heading">Участки</h2>
        <ul className={styles.stationList}>
          {stations.map((station) => <li key={station.id}>
            <button type="button" className={styles.stationButton} onClick={() => selectWorkstation(station.id)}>
              <Icon name="factory" /><strong>{station.title}</strong>
              <span data-tone={incidentStation?.id === station.id ? 'err' : 'ok'} className="mg-badge" data-dot>
                {incidentStation?.id === station.id ? 'Авария' : 'В работе'}
              </span>
              <Icon name="chevron-right" />
            </button>
          </li>)}
        </ul>
      </section>}

      {(view === 'workplace' || view === 'shift') && <>
        <TotalsPanel totals={summarizeRuns(data, runs)} />
        {view === 'workplace' && <section className={'mg-glass-1 ' + styles.panel}>
          <div className={styles.sectionTitle}>
            <div><h2>Текущая смена</h2><p>{shiftLabel(shift)}</p></div>
            <button type="button" className="mg-btn mg-btn--ghost" onClick={() => selectShift(shift.id)}>Открыть смену <Icon name="arrow-right" /></button>
          </div>
        </section>}
        {view === 'shift' && <section className={'mg-glass-1 ' + styles.panel} aria-labelledby="models-heading">
          <div className={styles.sectionTitle}><h2 id="models-heading">Выпуск по моделям</h2><ShiftBadge shift={shift} /></div>
          <div className={styles.modelGrid}>
            {runs.map((run) => {
              const model = data.vehicleModels.find((item) => item.id === run.modelId)!;
              return <button type="button" key={run.id} className={styles.modelCard} aria-pressed={modelRunId === run.id} onClick={() => setModelRunId((selected) => selected === run.id ? null : run.id)}>
                <strong>{model.title}</strong><span>{model.article}</span>
                <span>Годные <b>{run.good} из {run.input}</b></span>
                <span className="mg-badge" data-dot data-tone={run.end ? undefined : 'ok'}>{run.end ? 'Завершена' : 'В наработке'}</span>
              </button>;
            })}
          </div>
        </section>}
        <div className={styles.detailGrid} role="group" aria-label={modelRunId == null ? 'События смены' : 'События выбранной модели'}>
          <section className={'mg-glass-1 ' + styles.panel} aria-labelledby="stops-heading">
            <div className={styles.sectionTitle}>
              <h2 id="stops-heading">Простои</h2>
              <label className={styles.filter}>Вид
                <select value={filter} onChange={(event) => setFilter(event.target.value as StopFilter)}>
                  <option value="all">Все</option>
                  {data.downtimeTypes.map((type) => <option key={type.id} value={type.id}>{type.title}</option>)}
                </select>
              </label>
            </div>
            <StopRows data={data} events={filteredEvents} />
          </section>
          <section className={'mg-glass-1 ' + styles.panel} aria-labelledby="quality-heading">
            <div className={styles.sectionTitle}><h2 id="quality-heading">Брак и доработка</h2></div>
            <QualityRows data={data} runs={selectedRuns} />
          </section>
        </div>
      </>}

      {view === 'master' && <section className={'mg-glass-1 ' + styles.panel} aria-labelledby="history-heading">
        <h2 id="history-heading">История смен</h2>
        <ul className={styles.history}>
          {shifts.map((item) => {
            const totals = summarizeRuns(data, data.modelRuns.filter((run) => run.shiftId === item.id));
            const master = data.people.find((person) => person.id === item.masterId);
            return <li key={item.id}>
              <button type="button" className={styles.historyButton} onClick={() => selectShift(item.id)}>
                <span><strong>{shiftLabel(item)}</strong><small>{master?.fullname} · {timeLabel(item.start)}–{timeLabel(item.end)}</small></span>
                <ShiftBadge shift={item} />
                <span>{totals.good} годных</span><span>{totals.stopMinutes} мин простоев</span><Icon name="chevron-right" />
              </button>
            </li>;
          })}
        </ul>
      </section>}
      <footer className={styles.footer}><span>Демо-данные {data.version}</span></footer>
    </main>
  </div>;
}
