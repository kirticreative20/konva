import React from "react";
import UndoIcon from '@mui/icons-material/UndoTwoTone';
import RedoTwoToneIcon from '@mui/icons-material/RedoTwoTone';
import BackIcon from '@mui/icons-material/SubdirectoryArrowLeft';
import Back from '../../assets/img/back-button.png'
import DownloadIcon from '@mui/icons-material/Download';
import EditIcon from '@mui/icons-material/Edit';
import EyeIcon from '@mui/icons-material/Visibility';
import { useNavigate } from "react-router-dom";
function Topbar({ onPreviewClick, isPreviewMode, onPublishClick, onUndo, onRedo, undoStack, redoStack }) {
  const undoIconColor = undoStack.length === 0 ? "disabled" : "primary";
  const redoIconColor = redoStack.length === 0 ? "disabled" : "primary";
  const navigate = useNavigate();
  const onBack = () => {
    navigate(-1);
  }
  return (
    <div style={styles.topbar}>
      <div style={styles.back}>
        <h2 className="" style={{ color: 'black' }}>Editor</h2>
      </div>
      <div>

        <button onClick={onPreviewClick} style={styles.publishButton}>
          {!isPreviewMode ? <EyeIcon /> : <EditIcon />}
        </button>
        <button onClick={onPublishClick} style={styles.publishButton}>
          <DownloadIcon />
        </button>
        {!isPreviewMode ? (
          <>
            <UndoIcon
              color={undoIconColor}
              onClick={onUndo}
              style={{ margin: '0 10px', cursor: undoStack.length === 0 ? 'not-allowed' : 'pointer' }}
            />
            <RedoTwoToneIcon
              color={redoIconColor}
              onClick={onRedo}
              style={{ cursor: redoStack.length === 0 ? 'not-allowed' : 'pointer' }}
            />
          </>
        ) : (
          null
        )}
      </div>
    </div>
  );
}

const styles = {
  back: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  topbar: {
    position: 'sticky',
    top: '0',
    padding: '0 20px',
    display: "flex",
    justifyContent: "space-between",
    backgroundColor: 'white',
    borderBottom: '1px solid black',
    zIndex: '10'
  },
  previewButton: {

    backgroundColor: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: '20px',
    marginRight: '10px',
    padding: '13px'
  },
  publishButton: {
    backgroundColor: 'white',
    color: '#4f46e5',
    border: '1px solid #4f46e5',
    borderRadius: '4px',
    marginRight: '10px',
    cursor: 'pointer',

  }
};

export default Topbar;
