import axiosInstance from './axiosInstance';

export async function getAllFeeders() {
  try {
    const response = await axiosInstance.get('/allFeeders');
    return response.data; // returns array of feeder objects
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch all feeders');
  }
}

export async function getFeederById(feederId) {
  try {
    const response = await axiosInstance.get(`/feeder/${feederId}`);
    return response.data; // contains full feeder object
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch feeder by ID');
  }
}

export async function getFeeders(userId) {
  try {
    const response = await axiosInstance.post('/feeders', { userId });
    return response.data; // { feeders: [...] }
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch feeders');
  }
}

export async function activateFeeder(feederId) {
  try {
    const response = await axiosInstance.put(`/feeder/${feederId}/activate`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to activate feeder');
  }
}

export async function deactivateFeeder(feederId) {
  try {
    const response = await axiosInstance.put(`/feeder/${feederId}/deactivate`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to deactivate feeder');
  }
}

export async function editFeeder(feederId, updatedData) {
  try {
    const response = await axiosInstance.put(`/feeder/${feederId}/edit`, updatedData);
    return response.data.updatedFeeder; // return updated feeder object
  } catch (error) {
    throw new Error(error.response?.data?.message || `Failed to update feeder ${feederId}`);
  }
}

export async function deleteFeeder(feederId) {
  try {
    const response = await axiosInstance.delete(`/feeder/${feederId}`);
    return response.data; // { message: "Feeder deleted successfully." }
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to delete feeder');
  }
}

export async function connectFeeder(userId, feederConnectCode) {
  try {
    const response = await axiosInstance.post('/feeder/connect', {
      userId,
      feederConnectCode,
    });
    return response.data; // Expected to return { message: '...' }
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to connect feeder');
  }
}

export async function registerFeeder() {
  try {
    const response = await axiosInstance.post('/feeder/register');
    return response.data; // { message, feederId, feederConnectCode }
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to register feeder');
  }
}

export async function getFeederActivity(feederId, fromTimestamp, toTimestamp) {
  try {
    const response = await axiosInstance.post(`/feeder/${feederId}/activityList`, {
      activityFromTimestamp: fromTimestamp,
      activityToTimestamp: toTimestamp,
    });
    return response.data.activityTimestamps;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch activity');
  }
}



