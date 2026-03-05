import React, { useState } from 'react';
import {
    Paper,
    Typography,
    TextField,
    Box,
    Divider,
    Grid,
} from '@mui/material';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';

// Utility to safely format numbers and avoid 'NaN' string
const safeFormatNumber = (val: number, decimals: number = 3) => {
    return isNaN(val) ? '' : val.toFixed(decimals);
};

const DistanceConverter: React.FC = () => {
    const [kmStr, setKmStr] = useState<string>('');
    const [nmStr, setNmStr] = useState<string>('');
    const [ftStr, setFtStr] = useState<string>('');
    const [mStr, setMStr] = useState<string>('');

    const CONVERSION_FACTOR = 1.852; // 1 NM = 1.852 km
    const KM_TO_FT = 3280.839895; // 1 km = 3280.839895 ft
    const NM_TO_FT = 6076.1155; // 1 NM = 6076.1155 ft
    const FT_TO_KM = 0.0003048; // 1 ft = 0.0003048 km
    const FT_TO_NM = 0.000164578834; // 1 ft to NM
    const KM_TO_M = 1000; // 1 km = 1000 m
    const FT_TO_M = 0.3048; // 1 ft = 0.3048 m

    const M_TO_FT = 1 / 0.3048; // 1 m = 3.28084 ft

    const handleKmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setKmStr(value);
        const num = parseFloat(value);
        if (!isNaN(num)) {
            setNmStr(safeFormatNumber(num / CONVERSION_FACTOR));
            setFtStr(safeFormatNumber(num * KM_TO_FT));
            setMStr(safeFormatNumber(num * KM_TO_M));
        } else {
            setNmStr(value === '' ? '' : nmStr);
            setFtStr(value === '' ? '' : ftStr);
        }
    };

    const handleNmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setNmStr(value);
        const num = parseFloat(value);
        if (!isNaN(num)) {
            setKmStr(safeFormatNumber(num * CONVERSION_FACTOR));
            setFtStr(safeFormatNumber(num * NM_TO_FT));
            setMStr(safeFormatNumber(num * NM_TO_FT * FT_TO_M));
        } else {
            setKmStr(value === '' ? '' : kmStr);
            setFtStr(value === '' ? '' : ftStr);
        }
    };

    const handleFtChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setFtStr(value);
        const num = parseFloat(value);
        if (!isNaN(num)) {
            const km = num * FT_TO_KM;
            const nm = num * FT_TO_NM;
            setKmStr(safeFormatNumber(km));
            setNmStr(safeFormatNumber(nm));
            setMStr(safeFormatNumber(num * FT_TO_M));
        } else {
            setKmStr(value === '' ? '' : kmStr);
            setNmStr(value === '' ? '' : nmStr);
        }
    };

    const handleMChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setMStr(value);
        const num = parseFloat(value);
        if (!isNaN(num)) {
            const km = num / KM_TO_M;
            const nm = km / CONVERSION_FACTOR;
            setKmStr(safeFormatNumber(km));
            setNmStr(safeFormatNumber(nm));
            setFtStr(safeFormatNumber(num * M_TO_FT));
        } else {
            setKmStr(value === '' ? '' : kmStr);
            setNmStr(value === '' ? '' : nmStr);
            setFtStr(value === '' ? '' : ftStr);
        }
    };

    return (
        <Paper elevation={3} sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box display="flex" alignItems="center" mb={2}>
                <FlightTakeoffIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Distance Converter</Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <TextField
                        label="Kilometers (km)"
                        type="number"
                        fullWidth
                        value={kmStr}
                        onChange={handleKmChange}
                        variant="outlined"
                        size="small"
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        label="Feet (ft)"
                        type="number"
                        fullWidth
                        value={ftStr}
                        onChange={handleFtChange}
                        variant="outlined"
                        size="small"
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        label="Meters (m)"
                        type="number"
                        fullWidth
                        value={mStr}
                        onChange={handleMChange}
                        variant="outlined"
                        size="small"
                    />
                </Grid>
                <Grid item xs={12}>
                    <Typography align="center" variant="body2" color="text.secondary">
                        1 NM = 1.852 km
                    </Typography>
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        label="Nautical Miles (NM)"
                        type="number"
                        fullWidth
                        value={nmStr}
                        onChange={handleNmChange}
                        variant="outlined"
                        size="small"
                    />
                </Grid>
            </Grid>
        </Paper>
    );
};

export default DistanceConverter;
