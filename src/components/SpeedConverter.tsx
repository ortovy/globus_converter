import React, { useState } from 'react';
import {
    Paper,
    Typography,
    TextField,
    Box,
    Divider,
    Grid,
} from '@mui/material';
import SpeedIcon from '@mui/icons-material/Speed';

// Utility to safely format numbers and avoid 'NaN' string
const safeFormatNumber = (val: number, decimals: number = 3) => {
    return isNaN(val) ? '' : val.toFixed(decimals);
};

const SpeedConverter: React.FC = () => {
    const [ktsStr, setKtsStr] = useState<string>('');
    const [machStr, setMachStr] = useState<string>('');
    const [kphStr, setKphStr] = useState<string>('');
    const [msStr, setMsStr] = useState<string>('');

    const KTS_TO_KPH = 1.852;
    const MS_TO_KPH = 3.6;
    const MACH_TO_KTS = 661.47;

    const handleKtsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setKtsStr(value);
        const kts = parseFloat(value);
        if (!isNaN(kts)) {
            const kph = kts * KTS_TO_KPH;
            const ms = kph / MS_TO_KPH;
            const mach = kts / MACH_TO_KTS;
            setKphStr(safeFormatNumber(kph));
            setMsStr(safeFormatNumber(ms));
            setMachStr(safeFormatNumber(mach));
        } else {
            setKphStr(value === '' ? '' : kphStr);
            setMsStr(value === '' ? '' : msStr);
            setMachStr(value === '' ? '' : machStr);
        }
    };

    const handleMachChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setMachStr(value);
        const mach = parseFloat(value);
        if (!isNaN(mach)) {
            const kts = mach * MACH_TO_KTS;
            const kph = kts * KTS_TO_KPH;
            const ms = kph / MS_TO_KPH;
            setKtsStr(safeFormatNumber(kts));
            setKphStr(safeFormatNumber(kph));
            setMsStr(safeFormatNumber(ms));
        } else {
            setKtsStr(value === '' ? '' : ktsStr);
            setKphStr(value === '' ? '' : kphStr);
            setMsStr(value === '' ? '' : msStr);
        }
    };

    const handleKphChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setKphStr(value);
        const kph = parseFloat(value);
        if (!isNaN(kph)) {
            const kts = kph / KTS_TO_KPH;
            const ms = kph / MS_TO_KPH;
            const mach = kts / MACH_TO_KTS;
            setKtsStr(safeFormatNumber(kts));
            setMsStr(safeFormatNumber(ms));
            setMachStr(safeFormatNumber(mach));
        } else {
            setKtsStr(value === '' ? '' : ktsStr);
            setMsStr(value === '' ? '' : msStr);
            setMachStr(value === '' ? '' : machStr);
        }
    };

    const handleMsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setMsStr(value);
        const ms = parseFloat(value);
        if (!isNaN(ms)) {
            const kph = ms * MS_TO_KPH;
            const kts = kph / KTS_TO_KPH;
            const mach = kts / MACH_TO_KTS;
            setKphStr(safeFormatNumber(kph));
            setKtsStr(safeFormatNumber(kts));
            setMachStr(safeFormatNumber(mach));
        } else {
            setKphStr(value === '' ? '' : kphStr);
            setKtsStr(value === '' ? '' : ktsStr);
            setMachStr(value === '' ? '' : machStr);
        }
    };

    return (
        <Paper elevation={3} sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box display="flex" alignItems="center" mb={2}>
                <SpeedIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Airspeed Converter</Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <TextField
                        label="Knots (kts)"
                        type="number"
                        fullWidth
                        value={ktsStr}
                        onChange={handleKtsChange}
                        variant="outlined"
                        size="small"
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        label="Mach Number (M)"
                        type="number"
                        fullWidth
                        value={machStr}
                        onChange={handleMachChange}
                        variant="outlined"
                        size="small"
                        helperText="Based on Standard Atmosphere at Sea Level (15°C)"
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        label="Kilometers per Hour (km/h)"
                        type="number"
                        fullWidth
                        value={kphStr}
                        onChange={handleKphChange}
                        variant="outlined"
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        label="Meters per Second (m/s)"
                        type="number"
                        fullWidth
                        value={msStr}
                        onChange={handleMsChange}
                        variant="outlined"
                    />
                </Grid>
            </Grid>
        </Paper>
    );
};

export default SpeedConverter;
