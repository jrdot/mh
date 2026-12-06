import { render } from 'preact';
import '../../src/ui/tokens.css';

// 화면 구현은 S3 단계에서 Penpot 시안 기준으로 진행함
function App() {
  return <main>onboarding</main>;
}

render(<App />, document.getElementById('app')!);
