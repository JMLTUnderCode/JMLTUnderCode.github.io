import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { MainPage } from './pages/MainPage';

function App() {
    return (
        <LanguageProvider>
            <ThemeProvider>
                <MainPage />
            </ThemeProvider>
        </LanguageProvider>
    );
}

export default App;
