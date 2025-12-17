import React, { useEffect, useRef } from 'react';
import { Snackbar, Alert, IconButton, useMediaQuery, useTheme } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useTech } from '../context/TechContext';

const Notification = () => {
  const { notification, closeNotification } = useTech();
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
  const alertRef = useRef(null);

  useEffect(() => {
    if (notification.open && alertRef.current) {
      try { alertRef.current.focus(); } catch (e) { /* ignore */ }
    }
  }, [notification.open]);

  const anchorOrigin = isSmall
    ? { vertical: 'bottom', horizontal: 'center' }
    : { vertical: 'bottom', horizontal: 'right' };

  return (
    <Snackbar
      open={notification.open}
      autoHideDuration={4000}
      onClose={closeNotification}
      anchorOrigin={anchorOrigin}
      disableWindowBlurListener
      aria-live="polite"
    >
      <Alert
        elevation={6}
        ref={alertRef}
        onClose={closeNotification}
        severity={notification.severity || 'info'}
        variant="filled"
        action={(
          <IconButton
            size="small"
            aria-label="Закрыть уведомление"
            color="inherit"
            onClick={closeNotification}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        )}
        sx={{ display: 'flex', alignItems: 'center' }}
      >
        {notification.message}
      </Alert>
    </Snackbar>
  );
};

export default Notification;
