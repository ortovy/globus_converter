import {
    ThemeProvider,
    createTheme,
    CssBaseline,
    Container,
    Grid,
    Typography,
    Box,
} from '@mui/material';

import ZuluTimekeeper from './components/ZuluTimekeeper';
import DistanceConverter from './components/DistanceConverter';
import CoordinateTranslator from './components/CoordinateTranslator';
import SpeedConverter from './components/SpeedConverter';

// System fonts for strictly offline usage without external network requests
const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#90caf9',
        },
        background: {
            default: '#121212',
            paper: '#1e1e1e',
        },
    },
    typography: {
        fontFamily: 'Arial, Helvetica, sans-serif',
    },
});

// Main App Layout
function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Box sx={{ flexGrow: 1, minHeight: '100vh', py: 4, bgcolor: 'background.default' }}>
                <Container maxWidth="lg">
                    <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mb: 4, fontWeight: 'bold' }}>
                        Flight Ops Converter
                    </Typography>
                    <Grid container spacing={4} alignItems="stretch">
                        <Grid item xs={12} md={6}>
                            <ZuluTimekeeper />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <DistanceConverter />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <SpeedConverter />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <CoordinateTranslator />
                        </Grid>
                    </Grid>
                </Container>
            </Box>
        </ThemeProvider>
    );
}

export default App;
