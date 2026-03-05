import React, { useState, useRef } from 'react';
import {
    Paper,
    Typography,
    TextField,
    Box,
    Divider,
    Grid,
} from '@mui/material';
import ExploreIcon from '@mui/icons-material/Explore';
import { fromLatLon, toLatLon } from 'utm';

// Validators and Parsers
const parseDD = (str: string, isLat: boolean): number | null => {
    if (!str.trim()) return null;
    const num = parseFloat(str);
    if (!isNaN(num)) {
        if (isLat && num >= -90 && num <= 90) return num;
        if (!isLat && num >= -180 && num <= 180) return num;
    }
    return null;
};

const parseDMS = (str: string, isLat: boolean): number | null => {
    if (!str.trim()) return null;
    const match = str.trim().toUpperCase().match(/^([+-]?\d+(?:\.\d+)?)[\s°'":]+(\d+(?:\.\d+)?)(?:[\s°'":]+(\d+(?:\.\d+)?))?[\s°'":]*([NSEW]?)$/);
    if (!match) return null;
    const deg = parseFloat(match[1]);
    const min = parseFloat(match[2]);
    const sec = match[3] ? parseFloat(match[3]) : 0;
    const dir = match[4];

    if (dir) {
        if (isLat && dir !== 'N' && dir !== 'S') return null;
        if (!isLat && dir !== 'E' && dir !== 'W') return null;
    }
    if (min >= 60 || sec >= 60) return null;

    let dd = Math.abs(deg) + min / 60 + sec / 3600;
    if (dir === 'S' || dir === 'W' || deg < 0) dd = -dd;

    if (isLat && dd >= -90 && dd <= 90) return dd;
    if (!isLat && dd >= -180 && dd <= 180) return dd;
    return null;
};

const parseDDM = (str: string, isLat: boolean): number | null => {
    if (!str.trim()) return null;
    const match = str.trim().toUpperCase().match(/^([+-]?\d+(?:\.\d+)?)[\s°'":]+(\d+(?:\.\d+)?)[\s°'":]*([NSEW]?)$/);
    if (!match) return null;
    const deg = parseFloat(match[1]);
    const min = parseFloat(match[2]);
    const dir = match[3];

    if (dir) {
        if (isLat && dir !== 'N' && dir !== 'S') return null;
        if (!isLat && dir !== 'E' && dir !== 'W') return null;
    }
    if (min >= 60) return null;

    let dd = Math.abs(deg) + min / 60;
    if (dir === 'S' || dir === 'W' || deg < 0) dd = -dd;

    if (isLat && dd >= -90 && dd <= 90) return dd;
    if (!isLat && dd >= -180 && dd <= 180) return dd;
    return null;
};

const formatDD = (dd: number | null): string => {
    if (dd === null || isNaN(dd)) return '';
    return dd.toFixed(5);
};

const formatDMS = (dd: number | null, isLat: boolean): string => {
    if (dd === null || isNaN(dd)) return '';
    const dir = dd >= 0 ? (isLat ? 'N' : 'E') : (isLat ? 'S' : 'W');
    const absDd = Math.abs(dd);
    const deg = Math.floor(absDd);
    const minFloat = (absDd - deg) * 60;
    const min = Math.floor(minFloat);
    const sec = Math.round((minFloat - min) * 60);
    if (sec === 60) return `${deg}° ${min + 1}' 00" ${dir}`;
    return `${deg}° ${min.toString().padStart(2, '0')}' ${sec.toString().padStart(2, '0')}" ${dir}`;
};

const formatDDM = (dd: number | null, isLat: boolean): string => {
    if (dd === null || isNaN(dd)) return '';
    const dir = dd >= 0 ? (isLat ? 'N' : 'E') : (isLat ? 'S' : 'W');
    const absDd = Math.abs(dd);
    const deg = Math.floor(absDd);
    const minFloat = (absDd - deg) * 60;
    return `${deg}° ${minFloat.toFixed(3).padStart(6, '0')}' ${dir}`;
};

const formatUTM = (lat: number, lon: number): string => {
    try {
        const u = fromLatLon(lat, lon);
        return `${u.zoneNum} ${u.zoneLetter} ${Math.round(u.easting)} ${Math.round(u.northing)}`;
    } catch {
        return '';
    }
};

const parseUTM = (str: string): { lat: number, lon: number } | null => {
    const match = str.trim().toUpperCase().match(/^(\d{1,2})\s*([C-X])\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)$/);
    if (!match) return null;
    const zoneNum = parseInt(match[1], 10);
    const zoneLetter = match[2];
    const easting = parseFloat(match[3]);
    const northing = parseFloat(match[4]);
    try {
        const ll = toLatLon(easting, northing, zoneNum, zoneLetter);
        return { lat: ll.latitude, lon: ll.longitude };
    } catch {
        return null;
    }
};


const useCoordinate = (isLat: boolean, onParsedChange: (val: number | null) => void) => {
    const [ddStr, setDdStr] = useState('');
    const [dmsStr, setDmsStr] = useState('');
    const [ddmStr, setDdmStr] = useState('');

    const [ddError, setDdError] = useState(false);
    const [dmsError, setDmsError] = useState(false);
    const [ddmError, setDdmError] = useState(false);

    const updateFromDD = (val: string) => {
        setDdStr(val);
        const parsed = parseDD(val, isLat);
        onParsedChange(parsed);
        if (parsed !== null) {
            setDdError(false);
            setDmsError(false);
            setDdmError(false);
            setDmsStr(formatDMS(parsed, isLat));
            setDdmStr(formatDDM(parsed, isLat));
        } else if (!val) {
            setDdError(false);
            setDmsError(false);
            setDdmError(false);
            setDmsStr('');
            setDdmStr('');
        } else {
            setDdError(true);
            setDmsStr('');
            setDdmStr('');
        }
    };

    const updateFromDMS = (val: string) => {
        setDmsStr(val);
        const parsed = parseDMS(val, isLat);
        onParsedChange(parsed);
        if (parsed !== null) {
            setDdError(false);
            setDmsError(false);
            setDdmError(false);
            setDdStr(formatDD(parsed));
            setDdmStr(formatDDM(parsed, isLat));
        } else if (!val) {
            setDdError(false);
            setDmsError(false);
            setDdmError(false);
            setDdStr('');
            setDdmStr('');
        } else {
            setDmsError(true);
            setDdStr('');
            setDdmStr('');
        }
    };

    const updateFromDDM = (val: string) => {
        setDdmStr(val);
        const parsed = parseDDM(val, isLat);
        onParsedChange(parsed);
        if (parsed !== null) {
            setDdError(false);
            setDmsError(false);
            setDdmError(false);
            setDdStr(formatDD(parsed));
            setDmsStr(formatDMS(parsed, isLat));
        } else if (!val) {
            setDdError(false);
            setDmsError(false);
            setDdmError(false);
            setDdStr('');
            setDmsStr('');
        } else {
            setDdmError(true);
            setDdStr('');
            setDmsStr('');
        }
    };

    const setDirectly = (val: number | null) => {
        if (val !== null) {
            setDdStr(formatDD(val));
            setDmsStr(formatDMS(val, isLat));
            setDdmStr(formatDDM(val, isLat));
            setDdError(false);
            setDmsError(false);
            setDdmError(false);
        } else {
            setDdStr('');
            setDmsStr('');
            setDdmStr('');
            setDdError(false);
            setDmsError(false);
            setDdmError(false);
        }
    };

    return {
        ddStr, updateFromDD, ddError,
        dmsStr, updateFromDMS, dmsError,
        ddmStr, updateFromDDM, ddmError,
        setDirectly
    };
};

const CoordinateTranslator: React.FC = () => {
    const [utmStr, setUtmStr] = useState('');
    const [utmError, setUtmError] = useState(false);

    const latVal = useRef<number | null>(null);
    const lonVal = useRef<number | null>(null);

    const handleLatChange = (val: number | null) => {
        latVal.current = val;
        updateUtmIfPossible();
    };

    const handleLonChange = (val: number | null) => {
        lonVal.current = val;
        updateUtmIfPossible();
    };

    const lat = useCoordinate(true, handleLatChange);
    const lon = useCoordinate(false, handleLonChange);

    const updateUtmIfPossible = () => {
        if (latVal.current !== null && lonVal.current !== null) {
            setUtmStr(formatUTM(latVal.current, lonVal.current));
            setUtmError(false);
        } else {
            setUtmStr('');
            setUtmError(false);
        }
    };

    const updateFromUTM = (val: string) => {
        setUtmStr(val);
        const parsed = parseUTM(val);
        if (parsed !== null) {
            setUtmError(false);
            latVal.current = parsed.lat;
            lonVal.current = parsed.lon;
            lat.setDirectly(parsed.lat);
            lon.setDirectly(parsed.lon);
        } else if (!val) {
            setUtmError(false);
            latVal.current = null;
            lonVal.current = null;
            lat.setDirectly(null);
            lon.setDirectly(null);
        } else {
            setUtmError(true);
            latVal.current = null;
            lonVal.current = null;
            lat.setDirectly(null);
            lon.setDirectly(null);
        }
    };

    return (
        <Paper elevation={3} sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box display="flex" alignItems="center" mb={2}>
                <ExploreIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Coordinate Translator</Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />

            <Box display="flex" flexDirection="column" gap={2}>
                <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>Universal Transverse Mercator (UTM)</Typography>
                    <TextField
                        label="UTM"
                        fullWidth
                        value={utmStr}
                        onChange={e => updateFromUTM(e.target.value)}
                        error={utmError}
                        helperText={utmError && "Invalid UTM. Format: [Zone] [Band] [Easting] [Northing]"}
                        variant="outlined"
                        size="small"
                        placeholder="e.g. 36 R 668273 3550993"
                    />
                </Box>

                <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>Decimal Degrees (DD)</Typography>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Latitude"
                                fullWidth
                                value={lat.ddStr}
                                onChange={e => lat.updateFromDD(e.target.value)}
                                error={lat.ddError}
                                helperText={lat.ddError && "Invalid Lat DD"}
                                variant="outlined"
                                size="small"
                                placeholder="e.g. 32.0853"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Longitude"
                                fullWidth
                                value={lon.ddStr}
                                onChange={e => lon.updateFromDD(e.target.value)}
                                error={lon.ddError}
                                helperText={lon.ddError && "Invalid Lon DD"}
                                variant="outlined"
                                size="small"
                                placeholder="e.g. 34.7818"
                            />
                        </Grid>
                    </Grid>
                </Box>

                <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>Degrees Minutes Seconds (DMS)</Typography>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Latitude"
                                fullWidth
                                value={lat.dmsStr}
                                onChange={e => lat.updateFromDMS(e.target.value)}
                                error={lat.dmsError}
                                helperText={lat.dmsError && "Invalid Lat DMS"}
                                variant="outlined"
                                size="small"
                                placeholder="e.g. 32° 05' 07&quot; N"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Longitude"
                                fullWidth
                                value={lon.dmsStr}
                                onChange={e => lon.updateFromDMS(e.target.value)}
                                error={lon.dmsError}
                                helperText={lon.dmsError && "Invalid Lon DMS"}
                                variant="outlined"
                                size="small"
                                placeholder="e.g. 34° 46' 54&quot; E"
                            />
                        </Grid>
                    </Grid>
                </Box>

                <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>Degrees Decimal Minutes (DDM)</Typography>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Latitude"
                                fullWidth
                                value={lat.ddmStr}
                                onChange={e => lat.updateFromDDM(e.target.value)}
                                error={lat.ddmError}
                                helperText={lat.ddmError && "Invalid Lat DDM"}
                                variant="outlined"
                                size="small"
                                placeholder="e.g. 32° 05.118' N"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Longitude"
                                fullWidth
                                value={lon.ddmStr}
                                onChange={e => lon.updateFromDDM(e.target.value)}
                                error={lon.ddmError}
                                helperText={lon.ddmError && "Invalid Lon DDM"}
                                variant="outlined"
                                size="small"
                                placeholder="e.g. 34° 46.908' E"
                            />
                        </Grid>
                    </Grid>
                </Box>
            </Box>
        </Paper>
    );
};

export default CoordinateTranslator;
