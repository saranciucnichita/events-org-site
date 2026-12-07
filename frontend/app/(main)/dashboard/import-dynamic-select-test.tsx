/*
import { useState } from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';
import { getCompanyWorkers, getLocations, getEventCategories } from "../../actions";
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import FormGroup from '@mui/material/FormGroup'
import { formclear } from '../components/FormDataInterface';
type raw = {
  id: number;
  name: string;
};

export async function DataRetrieval() {
  try {
  const locations = await getLocations();
  const workers = await getCompanyWorkers();
  const categories = await getEventCategories();
  const statuses = await getEventStatuses();
  } catch (error) {
    throw new Error("Failed to load necessary data for creation dialog", {
		cause: error
	});
  }
  return <CreateUser locations={locations} workers={workers} categories={categories} statuses={statuses}/>;
}


function CreateUser({ locations, workers, categories }: { locations: raw, workers: number, categories: raw }) {
  const [form, setForm] = useState<formclear>({
    organizerId: "",
    categoryId: "",
    name: "",
    address: "",
    locationId: "",
    startTime: "",
    duration: "",
    status: "",
    estimatedBudget: ""
  });
  return (
  <Dialog>
        <DialogTitle>Subscribe</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Create new event
          </DialogContentText>
          <form onSubmit={handleSubmit} id="subscription-form">
                        <FormGroup>
                <FormControl variant='standard'>
                  <TextField
                    label="Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    fullWidth
                  />
                </FormControl>

                <FormControl variant='standard'>
                  <TextField
                    label="Address"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    fullWidth
                  />
                </FormControl>
                <FormControl fullWidth variant="standard">
                  <InputLabel id="location-select-label" shrink>
                    Locatia
                  </InputLabel>
                  <Select
                    name="location"
                    labelId="location-select-label"
                    id="location-select"
                    value={form.locationId}
                    onChange={handleLocation}
                    input={<WrappedLabel fullWidth />}
                  >
                    <MenuItem value="">
                      <em>Unknown</em>
                    </MenuItem>
                    {locations.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth variant="standard">
                <InputLabel id="location-select-label" shrink>
                    Locatia
                  </InputLabel>






                                </FormControl>
                

                </FormGroup>
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" form="event-creation-form">
            New event
          </Button>
        </DialogActions>
      </Dialog>
  );
}
  */