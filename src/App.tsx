// App.tsx
import {Container} from 'component/Container/Container.tsx';
import {Scroll} from "component/Scroll/Scroll.tsx";
import {Wrapper} from "component/Wrapper/Wrapper.tsx";
import './App.css';


export default function App() {

    return (
        <Container as={'main'} className={'content'} size={'WIDE'} style={{display: 'flex', flexDirection: 'column'}}>
            <Scroll style={{inlineSize: '560px', gap: '8px'}} direction={'row'}>
                <Wrapper style={{minBlockSize: '120px', minInlineSize: '220px', backgroundColor: 'black'}}></Wrapper>
                <Wrapper style={{minBlockSize: '120px', minInlineSize: '220px', backgroundColor: 'black'}}></Wrapper>
                <Wrapper style={{minBlockSize: '120px', minInlineSize: '220px', backgroundColor: 'black'}}></Wrapper>
                <Wrapper style={{minBlockSize: '120px', minInlineSize: '220px', backgroundColor: 'black'}}></Wrapper>
                <Wrapper style={{minBlockSize: '120px', minInlineSize: '220px', backgroundColor: 'black'}}></Wrapper>
                <Wrapper style={{minBlockSize: '120px', minInlineSize: '220px', backgroundColor: 'black'}}></Wrapper>
            </Scroll>


            <div className={'scroll'} style={{inlineSize: '560px', marginInline: 'auto'}}>
                <div className="scroll__conetn" style={{inlineSize: '560px', display: 'flex', gap: '8px'}}>
                    <Wrapper style={{minBlockSize: '120px', minInlineSize: '220px', backgroundColor: 'black'}}></Wrapper>
                    <Wrapper style={{minBlockSize: '120px', minInlineSize: '220px', backgroundColor: 'black'}}></Wrapper>
                    <Wrapper style={{minBlockSize: '120px', minInlineSize: '220px', backgroundColor: 'black'}}></Wrapper>
                    <Wrapper style={{minBlockSize: '120px', minInlineSize: '220px', backgroundColor: 'black'}}></Wrapper>
                    <Wrapper style={{minBlockSize: '120px', minInlineSize: '220px', backgroundColor: 'black'}}></Wrapper>
                    <Wrapper style={{minBlockSize: '120px', minInlineSize: '220px', backgroundColor: 'black'}}></Wrapper>
                </div>
            </div>
        </Container>
    );
}
