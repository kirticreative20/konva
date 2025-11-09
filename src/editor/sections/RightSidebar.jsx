
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
function RightSidebar({ element, updateElement, deleteElement }) {
    if (!element) {
        return (
            <div className="sidebar right-sidebar">
                <p style={{ color: 'black' }}>Select a component to edit its properties.</p>
            </div>
        );
    }

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            updateElement({ src: imageUrl });
        }
    };

    const handleDelete = () => {
        deleteElement(element.id);
    };

    const handleChange = (field, value) => {
        updateElement({ [field]: value });
    };

    return (
        <div className="sidebar right-sidebar">
            <h3 style={{ color: 'black' }}>Edit Properties</h3>

            {element.type === "Heading" || element.type === "Paragraph" ? (
                <>
                    <div style={{ display: "flex", gap: "10px", marginBottom: "7%" }}>
                        <TextField
                            label="X Position"
                            type="number"
                            variant="outlined"
                            value={element.x || 0}
                            onChange={(e) => handleChange("x", parseInt(e.target.value, 10))}
                            style={{ flex: 1 }}
                        />
                        <TextField
                            label="Y Position"
                            type="number"
                            variant="outlined"
                            value={element.y || 0}
                            onChange={(e) => handleChange("y", parseInt(e.target.value, 10))}
                            style={{ flex: 1 }}
                        />
                    </div>

                    <TextField
                        label="Text"
                        variant="outlined"
                        value={element.text}
                        onChange={(e) => handleChange("text", e.target.value)}
                        style={{ marginBottom: '7%', width: "100%" }}
                    />

                    <TextField
                    fullWidth
                        label="Font Size"
                        type="number"
                        variant="outlined"
                        value={element.fontSize}
                        onChange={(e) => handleChange("fontSize", parseInt(e.target.value, 10))}
                        style={{ marginBottom: '7%', flex: 1 }}
                    />

                    <FormControl fullWidth variant="outlined" style={{ marginBottom:'7%',flex: 1 }}>
                        <InputLabel>Font Family</InputLabel>
                        <Select
                            value={element.fontFamily || ""}
                            onChange={(e) => handleChange("fontFamily", e.target.value)}
                            label="Font Family"
                        >
                            <MenuItem value="Arial">Arial</MenuItem>
                            <MenuItem value="Times New Roman">Times New Roman</MenuItem>
                            <MenuItem value="Courier New">Courier New</MenuItem>
                            <MenuItem value="Georgia">Georgia</MenuItem>
                            <MenuItem value="Verdana">Verdana</MenuItem>
                        </Select>
                    </FormControl>

                    <TextField
                    fullWidth
                        label="Font Weight"
                        type="number"
                        variant="outlined"
                        value={element.fontWeight}
                        onChange={(e) => handleChange("fontWeight", parseInt(e.target.value, 10))}
                        style={{ marginBottom: '7%', flex: 1 }}
                    />



                    <FormControl fullWidth variant="outlined" style={{marginBottom:'7%', flex: 1 }}>
                        <InputLabel>Text Style</InputLabel>
                        <Select
                            value={element.textStyle || ""}
                            onChange={(e) => handleChange("textStyle", e.target.value)}
                            label="Text Style"
                        >
                            <MenuItem value="normal">Normal</MenuItem>
                            <MenuItem value="italic">Italic</MenuItem>
                            <MenuItem value="oblique">Oblique</MenuItem>
                            <MenuItem value="bold">Bold</MenuItem>

                        </Select>
                    </FormControl>

                    <label style={{ color: 'gray',marginRight:'42%' }}>Text Color</label>
                    <input
                        type="color"
                        value={element.textColor}
                        onChange={(e) => handleChange("textColor", e.target.value)}
                        style={{ marginBottom: '7%', padding: "5px", border: '1px solid gray', borderRadius: '4px' }}
                    />

                </>
            ) : element.type === "Image" ? (
                <>
                    <label style={{ color: 'gray' }}>Image Source</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ padding: '10px', margin: '10px 0', backgroundColor: '#f8f9fa', color: 'black' }}
                    />

                    <TextField id="outlined-number" type='number' label="Width" variant="outlined" value={element.width}
                        onChange={(e) => handleChange("width", parseInt(e.target.value, 10))} style={{ marginBottom: '7%', marginTop: '7%' }} />

                    <TextField id="outlined-number" type='number' label="Height" variant="outlined" value={element.height}
                        onChange={(e) => handleChange("height", parseInt(e.target.value, 10))} style={{ marginBottom: '7%' }} />
                </>
            ) :

                element.type === "Button" ? (
                    <>

                        <TextField id="outlined-basic" label="Text" variant="outlined" value={element.text}
                            onChange={(e) => handleChange("text", e.target.value)} style={{ marginBottom: '7%' }} />

                        <TextField id="outlined-number" type='number' label="Width" variant="outlined" value={element.width}
                            onChange={(e) => handleChange("width", parseInt(e.target.value, 10))} style={{ marginBottom: '7%' }} />

                        <TextField id="outlined-number" type='number' label="Height" variant="outlined" value={element.height}
                            onChange={(e) => handleChange("height", parseInt(e.target.value, 10))} style={{ marginBottom: '7%' }} />

                        <label style={{ marginRight: '16%', color: 'gray' }}>Background Color</label>
                        <input
                            type="color"
                            value={element.backgroundColor}
                            onChange={(e) => handleChange("backgroundColor", e.target.value)}
                            style={{ padding: "10px", margin: "10px 0", backgroundColor: '#f8f9fa', color: 'black', border: '1px solid gray', borderRadius: '4px' }}
                        />
                        <br />

                        <label style={{ marginRight: '43%', color: 'gray' }}>Text Color</label>
                        <input
                            type="color"
                            value={element.textColor}
                            placeholder={element.textColor}
                            onChange={(e) => handleChange("textColor", e.target.value)}
                            style={{ padding: "10px", margin: "10px 0", backgroundColor: '#f8f9fa', color: 'black', border: '1px solid gray', borderRadius: '4px' }}
                        /><br />

                    </>
                ) : element.type === "Divider" ? (
                    <>
                        <TextField
                            id="outlined-number"
                            type='number'
                            label="Width"
                            variant="outlined"
                            value={element.width || ""}
                            onChange={(e) => handleChange("width", parseInt(e.target.value, 10) || 1)}
                            style={{ marginBottom: '7%', marginTop: '7%' }}
                        />
                        <TextField id="outlined-number" type='number' label="Height" variant="outlined" value={element.height}
                            onChange={(e) => handleChange("height", parseInt(e.target.value, 10))} style={{ marginBottom: '7%' }} />

                        <label style={{ marginRight: '57%', color: 'gray' }}>Color</label>
                        <input
                            type="color"
                            value={element.color || "#000000"}
                            onChange={(e) => handleChange("color", e.target.value)}
                            style={{ padding: "10px", margin: "10px 0", backgroundColor: '#f8f9fa', color: 'black', border: '1px solid gray', borderRadius: '4px' }}
                        />
                    </>
                ) : element.type === "Background" ? (
                    <>
                        <label style={{ color: 'gray' }}>Background Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files[0];
                                if (file) {
                                    const imageUrl = URL.createObjectURL(file);
                                    handleChange("src", imageUrl);
                                }
                            }}
                            style={{ padding: "10px", margin: "10px 0", backgroundColor: '#f8f9fa', color: 'black' }}
                        />

                        <TextField id="outlined-number" type='number' label="Width" variant="outlined"
                            value={element.width}
                            onChange={(e) => handleChange("width", parseInt(e.target.value, 10))}
                            style={{ marginBottom: '7%' }}
                        />

                        <TextField id="outlined-number" type='number' label="Height" variant="outlined"
                            value={element.height}
                            onChange={(e) => handleChange("height", parseInt(e.target.value, 10))}
                            style={{ marginBottom: '7%' }}
                        />
                    </>
                ) : element.type === "Card" ? (
                    <>
                        <TextField
                            label="Card Title"
                            variant="outlined"
                            value={element.title}
                            onChange={(e) => handleChange("title", e.target.value)}
                            style={{ marginBottom: "7%" }}
                        />
                        <TextField
                            label="Card Content"
                            variant="outlined"
                            value={element.content}
                            onChange={(e) => handleChange("content", e.target.value)}
                            style={{ marginBottom: "7%" }}
                        />
                        <TextField
                            id='outlined-number'
                            label="Width"
                            variant="outlined"
                            type='number'
                            value={element.width}
                            onChange={(e) => handleChange("width", parseInt(e.target.value, 10))}
                            style={{ marginBottom: "7%" }}
                        />
                        <TextField
                            id='outlined-number'
                            label="Height"
                            variant="outlined"
                            type='number'
                            value={element.height}
                            onChange={(e) => handleChange("height", parseInt(e.target.value, 10))}
                            style={{ marginBottom: "7%" }}
                        /><br />
                        <label style={{ color: 'gray' }}>Image Source</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            style={{ padding: '10px', margin: '10px 0', backgroundColor: '#f8f9fa', color: 'black' }}
                        />
                        <br />
                        <label style={{ marginRight: '20%', color: 'gray' }}>Text Color</label>
                        <input
                            type="color"
                            value={element.backgroundColor}
                            placeholder={element.backgroundColor}
                            onChange={(e) => handleChange("backgroundColor", e.target.value)}
                            style={{ padding: "10px", margin: "10px 25px", backgroundColor: '#f8f9fa', color: 'black', border: '1px solid gray', borderRadius: '4px' }}
                        />
                    </>
                ) : element.type === "List" ? (
                    <>
                        <TextField
                            id="outlined-basic"
                            label="List Items (comma-separated)"
                            variant="outlined"
                            value={element.items ? element.items.join(", ") : ""}
                            onChange={(e) => handleChange("items", e.target.value.split(",").map(item => item.trim()))}
                            style={{ marginBottom: '7%' }}
                        />

                        <TextField
                            id="outlined-number"
                            type='number'
                            label="Font Size"
                            variant="outlined"
                            value={element.fontSize || 16}
                            onChange={(e) => handleChange("fontSize", parseInt(e.target.value, 10))}
                            style={{ marginBottom: '7%' }}
                        />

                        <br />

                        <FormControl sx={{ my: 4, minWidth: 220 }}>
                            <InputLabel id="demo-simple-select-label">List Type</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={element.listType || "unordered"}
                                label="List Type"
                                onChange={(e) => handleChange("listType", e.target.value)}
                            >
                                <MenuItem value='unordered'>Unordered (•)</MenuItem>
                                <MenuItem value='ordered'>Ordered (1, 2, 3)</MenuItem>

                            </Select>
                        </FormControl>
                        <br />
                        <label style={{ marginRight: '43%', color: 'gray' }}>Text Color</label>
                        <input
                            type="color"
                            value={element.textColor || "#000000"} 
                            onChange={(e) => handleChange("textColor", e.target.value)}
                            style={{ padding: "10px", margin: "10px 0", backgroundColor: '#f8f9fa', color: 'black', border: '1px solid gray', borderRadius: '4px' }}
                        />
                    </>
                ) : element.type === "Table" ? (
                    <>
                        <TextField
                            id="outlined-basic"
                            label="Table Data (comma-separated, row by row)"
                            variant="outlined"
                            value={element.data ? element.data.map(row => row.join(", ")).join(" | ") : ""}
                            onChange={(e) => {
                                const rows = e.target.value.split("|").map(row => row.split(",").map(item => item.trim()));
                                handleChange("data", rows);
                            }}
                            style={{ marginBottom: '7%' }}
                        />
                        <TextField
                            id="outlined-number"
                            type='number'
                            label="Rows"
                            variant="outlined"
                            value={element.rows}
                            onChange={(e) => handleChange("rows", parseInt(e.target.value, 10))}
                            style={{ marginBottom: '7%' }}
                        />

                        <TextField
                            id="outlined-number"
                            type='number'
                            label="Columns"
                            variant="outlined"
                            value={element.columns}
                            onChange={(e) => handleChange("columns", parseInt(e.target.value, 10))}
                            style={{ marginBottom: '7%' }}
                        />

                        <TextField
                            id="outlined-number"
                            type='number'
                            label="Cell Width"
                            variant="outlined"
                            value={element.cellWidth}
                            onChange={(e) => handleChange("cellWidth", parseInt(e.target.value, 10))}
                            style={{ marginBottom: '7%' }}
                        />

                        <TextField
                            id="outlined-number"
                            type='number'
                            label="Cell Height"
                            variant="outlined"
                            value={element.cellHeight}
                            onChange={(e) => handleChange("cellHeight", parseInt(e.target.value, 10))}
                            style={{ marginBottom: '7%' }}
                        />
                        <br />
                        <label style={{ marginRight: '33%', color: 'gray' }}>Border Color</label>
                        <input
                            type="color"
                            value={element.borderColor}
                            onChange={(e) => handleChange("borderColor", e.target.value)}
                            style={{ padding: "10px", margin: "10px 0", backgroundColor: '#f8f9fa', color: 'black', border: '1px solid gray', borderRadius: '4px' }}
                        />
                        <br />
                        <label style={{ marginRight: '42%', color: 'gray' }}>Text Color</label>
                        <input
                            type="color"
                            value={element.textColor}
                            onChange={(e) => handleChange("textColor", e.target.value)}
                            style={{ padding: "10px", margin: "10px 0", backgroundColor: '#f8f9fa', color: 'black', border: '1px solid gray', borderRadius: '4px' }}
                        />


                    </>
                ) : element.type === "Box" ? (
                    <>
                        <TextField
                            id="outlined-number"
                            type='number'
                            label="Width"
                            variant="outlined"
                            value={element.width}
                            onChange={(e) => handleChange("width", parseInt(e.target.value, 10))}
                            style={{ marginBottom: '7%' }}
                        />

                        <TextField
                            id="outlined-number"
                            type='number'
                            label="Height"
                            variant="outlined"
                            value={element.height}
                            onChange={(e) => handleChange("height", parseInt(e.target.value, 10))}
                            style={{ marginBottom: '7%' }}
                        />

                        <label style={{ marginRight: '44%', color: 'gray' }}>Fill Color</label>
                        <input
                            type="color"
                            value={element.fill}
                            onChange={(e) => handleChange("fill", e.target.value)}
                            style={{ padding: "10px", margin: "10px 0", backgroundColor: '#f8f9fa', color: 'black', border: '1px solid gray', borderRadius: '4px' }}
                        />
                    </>
                ) : element.type === "Circle" ? (
                    <>
                        <TextField
                            id="outlined-number"
                            type='number'
                            label="Radius"
                            variant="outlined"
                            value={element.radius}
                            onChange={(e) => handleChange("radius", parseInt(e.target.value, 10))}
                            style={{ marginBottom: '7%' }}
                        />

                        <label style={{ marginRight: '44%', color: 'gray' }}>Fill Color</label>
                        <input
                            type="color"
                            value={element.fill}
                            onChange={(e) => handleChange("fill", e.target.value)}
                            style={{ padding: "10px", margin: "10px 0", backgroundColor: '#f8f9fa', color: 'black', border: '1px solid gray', borderRadius: '4px' }}
                        />
                    </>
                ) : null}




            <br />

            <Button onClick={handleDelete} variant="contained" color="error" startIcon={<DeleteIcon />}>
                Delete
            </Button>

        </div>
    );
}

export default RightSidebar;
