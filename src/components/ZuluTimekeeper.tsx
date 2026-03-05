import React, { useState } from 'react';
import {
    Paper,
    Typography,
    TextField,
    Button,
    Box,
    Divider,
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const ZuluTimekeeper: React.FC = () => {
    const [localTime, setLocalTime] = useState<string>('');
    const [utcTime, setUtcTime] = useState<string>('');
    const [unixTime, setUnixTime] = useState<string>('');

    const handleLocalChange = (val: string) => {
        setLocalTime(val);
        if (!val) {
            setUtcTime('');
            setUnixTime('');
            return;
        }
        const date = new Date(val);
        if (!isNaN(date.getTime())) {
            setUtcTime(date.toISOString());
            setUnixTime(Math.floor(date.getTime() / 1000).toString());
        }
    };

    const handleUtcChange = (val: string) => {
        setUtcTime(val);
        if (!val) {
            setLocalTime('');
            setUnixTime('');
            return;
        }
        const date = new Date(val);
        if (!isNaN(date.getTime())) {
            setUnixTime(Math.floor(date.getTime() / 1000).toString());
            const offset = date.getTimezoneOffset();
            const localNow = new Date(date.getTime() - offset * 60 * 1000);
            setLocalTime(localNow.toISOString().slice(0, 16));
        }
    };

    const handleUnixChange = (val: string) => {
        setUnixTime(val);
        if (!val) {
            setLocalTime('');
            setUtcTime('');
            return;
        }
        const num = parseInt(val, 10);
        if (!isNaN(num)) {
            const date = new Date(num * 1000);
            setUtcTime(date.toISOString());
            const offset = date.getTimezoneOffset();
            const localNow = new Date(date.getTime() - offset * 60 * 1000);
            setLocalTime(localNow.toISOString().slice(0, 16));
        }
    };

    const handleSetToNow = () => {
        const now = new Date();
        const offset = now.getTimezoneOffset();
        const localNow = new Date(now.getTime() - offset * 60 * 1000);
        const isoLocal = localNow.toISOString().slice(0, 16);
        handleLocalChange(isoLocal);
    };

    return (
        <Paper elevation={3} sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box display="flex" alignItems="center" mb={2} justifyContent="space-between">
                <Box display="flex" alignItems="center">
                    <AccessTimeIcon color="primary" sx={{ mr: 1 }} />
                    <Typography variant="h6">Zulu Timekeeper</Typography>
                </Box>
                <Button
                    variant="outlined"
                    color="secondary"
                    size="small"
                    startIcon={<AccessTimeIcon />}
                    onClick={handleSetToNow}
                    sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold' }}
                >
                    Now
                </Button>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Box display="flex" flexDirection="column" gap={2}>
                <TextField
                    label="Local Time"
                    type="datetime-local"
                    value={localTime}
                    onChange={(e) => handleLocalChange(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    variant="outlined"
                    size="small"
                />
                <TextField
                    label="UTC (Zulu) Time"
                    type="text"
                    value={utcTime}
                    onChange={(e) => handleUtcChange(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    variant="outlined"
                    size="small"
                    placeholder="YYYY-MM-DDTHH:mm:ss.sssZ"
                />
                <TextField
                    label="Unix Epoch"
                    type="number"
                    value={unixTime}
                    onChange={(e) => handleUnixChange(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    variant="outlined"
                    size="small"
                />
            </Box>
        </Paper>
    );
};

export default ZuluTimekeeper;
