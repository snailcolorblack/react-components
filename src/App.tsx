// App.tsx — витрина всех вариантов Scroll (черновой dev-харнесс).
import type {CSSProperties} from 'react';
import {Container} from 'component/Container/Container.tsx';
import {Scroll} from 'component/Scroll/Scroll.tsx';
import './App.css';

const CARDS = Array.from({length: 14}, (_, index) => `Карточка ${index + 1}`);

const card: CSSProperties = {
    flex: 'none',
    inlineSize: '12rem',
    blockSize: '7rem',
    display: 'grid',
    placeItems: 'center',
    borderRadius: '0.5rem',
    background: 'var(--base-color-200)',
    border: '1px solid var(--contrast-alpha-20)',
};

const gap: CSSProperties = {gap: '1rem'};

function cards() {
    return CARDS.map(name => <div key={name} style={card}>{name}</div>);
}

/** Один вариант: заголовок, пояснение и сама лента. */
function Variant({title, note, children}: {title: string, note: string, children: React.ReactNode}) {
    return (
        <section style={{display: 'flex', flexDirection: 'column', gap: '0.5rem', inlineSize: '100%'}}>
            <h2 style={{margin: 0, fontSize: '1rem'}}>{title}</h2>
            <p style={{margin: 0, color: 'var(--contrast-alpha-60)', fontSize: '0.875rem'}}>{note}</p>
            {children}
        </section>
    );
}

export default function App() {
    return (
        <Container
            as="main"
            className="content"
            size="WIDE"
            style={{display: 'flex', flexDirection: 'column', gap: '2.5rem'}}
        >
            <Variant title="Свободная" note="Останавливается там, где отпустили.">
                <Scroll direction="row" label="Свободная лента" style={gap}>
                    {cards()}
                </Scroll>
            </Variant>

            <Variant title="С привязкой" note="Всегда стоит началом элемента; щелчок колеса — ровно на один.">
                <Scroll mode="fixed" direction="row" label="Лента с привязкой" style={gap}>
                    {cards()}
                </Scroll>
            </Variant>

            <Variant title="Из ссылок" note="Лишней остановки табуляции нет — ходят через сами карточки.">
                <Scroll mode="fixed" direction="row" style={gap}>
                    {CARDS.map(name => (
                        <a key={name} href="#карточка" style={{...card, color: 'inherit', textDecoration: 'none'}}>{name}</a>
                    ))}
                </Scroll>
            </Variant>

            <Variant title="Списком (as=ul)" note="Список остаётся списком, прокрутка не меняется.">
                <Scroll as="ul" mode="fixed" direction="row" label="Список" style={{...gap, listStyle: 'none', margin: 0, padding: 0}}>
                    {CARDS.map(name => <li key={name} style={card}>{name}</li>)}
                </Scroll>
            </Variant>

            <Variant title="Вертикальная" note="Колесо здесь родное, перехватывать нечего.">
                <Scroll axis="block" mode="fixed" direction="column" label="Вертикальная лента" style={{...gap, blockSize: '16rem'}}>
                    {CARDS.map(name => <div key={name} style={{...card, inlineSize: 'auto'}}>{name}</div>)}
                </Scroll>
            </Variant>

            <Variant title="С удержанием" note="На краю прокрутка не уходит странице (trap).">
                <Scroll trap direction="row" label="Лента с удержанием" style={gap}>
                    {cards()}
                </Scroll>
            </Variant>

            <Variant title="С растушёвкой" note="Содержимое растворяется там, где лента продолжается.">
                <Scroll fade direction="row" label="Лента с растушёвкой" style={gap}>
                    {cards()}
                </Scroll>
            </Variant>

            <Variant title="Со стрелками" note="::scroll-button() — настоящие кнопки браузера; где их нет, компонент рисует свои.">
                <Scroll arrows startLabel="Назад" endLabel="Вперёд" fade mode="fixed" direction="row" label="Лента со стрелками" style={gap}>
                    {cards()}
                </Scroll>
            </Variant>

            <Variant title="За отступы родителя (bleed)" note="Лента идёт во всю ширину карточки, отступ возвращается первому и последнему элементу.">
                <div style={{padding: '2rem', background: 'var(--base-color-200)', borderRadius: '0.75rem'}}>
                    <h3 style={{margin: '0 0 1rem'}}>Заголовок стоит по отступу</h3>
                    <Scroll bleed fade arrows startLabel="Назад" endLabel="Вперёд" direction="row" label="Лента во всю карточку" style={gap}>
                        {cards()}
                    </Scroll>
                </div>
            </Variant>

            <Variant title="Без полосы" note="Полосу прячут только вместе с растушёвкой или стрелками.">
                <Scroll bar={false} fade direction="row" label="Лента без полосы" style={gap}>
                    {cards()}
                </Scroll>
            </Variant>

            <Variant title="Свой отступ" note="Отступ прицепленного элемента от края — переменная --scroll-padding.">
                <Scroll mode="fixed" direction="row" label="Свой отступ" style={{...gap, '--scroll-padding': '3rem'} as CSSProperties}>
                    {cards()}
                </Scroll>
            </Variant>

            <Variant title="Контент за блоком (overflow)" note="Блок 300px по центру контейнера 700px; контент виден во всю ширину, срезается только внешним overflow: hidden.">
                <div style={{inlineSize: '700px', maxInlineSize: '100%', overflow: 'hidden', borderRadius: '0.75rem', background: 'var(--base-color-200)', padding: '2rem 0'}}>
                    <div style={{inlineSize: '300px', marginInline: 'auto'}}>
                        <Scroll
                            overflow="200px"
                            direction="row"
                            bar={false}
                            arrows
                            startLabel="Назад"
                            endLabel="Вперёд"
                            label="Лента во всю ширину контейнера"
                            style={gap}
                        >
                            {cards()}
                        </Scroll>
                    </div>
                </div>
            </Variant>
        </Container>
    );
}
