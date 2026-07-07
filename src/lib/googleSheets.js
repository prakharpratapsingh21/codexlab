import { GOOGLE_SHEET_ID } from "@/config/googleConfig";
import { customFetch } from "@/utils/fetcher";

/**
 * Parses Google Visualization API response into clean JSON objects
 */
function parseGvizResponse(responseText) {
  try {
    const rawJsonString = responseText.match(/google\.visualization\.Query\.setResponse\(([\s\S]*?)\);/)[1];
    const data = JSON.parse(rawJsonString);
    
    if (data.status !== "ok") {
      throw new Error(data.errors?.[0]?.detailed_message || "Failed to fetch from Google Sheets");
    }

    const cols = data.table.cols.map(c => c.label || c.id);
    const rows = data.table.rows.map(row => {
      const parsedRow = {};
      row.c.forEach((cell, idx) => {
        const colName = cols[idx];
        if (colName) {
          // Extract cell value, handle cases where cell might be null
          parsedRow[colName] = cell ? (cell.v !== undefined ? cell.v : null) : null;
        }
      });
      return parsedRow;
    });

    return rows;
  } catch (error) {
    console.error("Error parsing Google Sheets Viz JSON:", error);
    return null;
  }
}

/**
 * Fetch table rows from a specific sheet tab by name
 */
export async function fetchSheetData(sheetName) {
  if (!GOOGLE_SHEET_ID || GOOGLE_SHEET_ID === "YOUR_GOOGLE_SHEET_ID") {
    return null;
  }

  try {
    const url = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?sheet=${encodeURIComponent(sheetName)}&tqx=out:json`;
    const response = await customFetch(url);
    const text = await response.text();
    return parseGvizResponse(text);
  } catch (error) {
    console.error(`Error loading Google Sheet tab "${sheetName}":`, error);
    return null;
  }
}
