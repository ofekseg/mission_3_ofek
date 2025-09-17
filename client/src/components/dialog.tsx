import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useState } from 'react';
import addMeetingAPi from '../content/addMeeting';

export default function AlertDialog(this: any) {
    const [open, setOpen] = React.useState(false);
    const [descreption, setDescreption] = useState(String);
    const [room_meeeting, setRoomMeeeting] = useState(String);
    const [start_date_time, setStartDateTime] = React.useState("any");
    const [end_date_time, setEndDateTime] = React.useState("any");

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <React.Fragment>
            <Button variant="outlined" onClick={handleClickOpen}>
                add new meeting
            </Button>
            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    {"Details Of Meeting"}
                </DialogTitle>
                <DialogContent>
                    <div>
                        <label> descreption</label>
                        <input type="text" onChange={() => { setDescreption((this.value) as any) }} />
                    </div>
                    <div>
                        <label> room_meeeting</label>
                        <input type="text" onChange={() => { setRoomMeeeting((this.value) as any) }} />

                    </div>
                    <div>
                        <label> start_date_time</label>
                        <input type="datetime-local" onChange={() => { setStartDateTime((this.value) as any) }} />
                    </div>
                    <div>
                        <label> end_date_time</label>
                        <input type="datetime-local" onChange={() => { setEndDateTime((this.value) as any) }} />
                    </div>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => {


                        addMeetingAPi(descreption, room_meeeting, start_date_time, end_date_time);
                        handleClose();

                    }} autoFocus>
                        add
                    </Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}
