import React, { useEffect, useRef, useState } from 'react';
// import 'datatables.net-bs5';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import $ from 'jquery';

const ShowInfo = () => {

  return (
    <div>
      <div className="container mt-2 mb-2 " style={{ backgroundColor: '#f3f1f1' }} >
        <div className='header'></div>
        <h3 className= "row mb-3"> Master </h3>
        <div className= "row mb-3">
          <div className="col-3">
            <div className="mb-3">
              <label htmlFor="Name">name <b style={{color:'red'}}>*</b></label>
              <input type="text" className="form-control" id="name" placeholder="Enter Name" name="name"
              value={clientName} onChange={(e) => setClientName(e.target.value)}  />
            </div>
          </div>
          <div className = "col-3">
            <div className="mb-3">
              <label htmlFor="SiteNm">Site Name   <b style={{color:'red'}}>*</b></label>
              <input type="text" className="form-control" id="SiteNm" placeholder="Enter Site Name" name="SiteNm"
               value={siteName} onChange={(e) => setSiteName(e.target.value)}  />
            </div>
          </div>
          <div className="col-3">
            <div>
              <label htmlFor="SupName">Supervisor Name <b style={{color:'red'}}>*</b></label>
                <select className="form-select" id="SupName" name="SupName"  value={supervisorId}
                    onChange={(e) => setSupervisorId(e.target.value)}>
                  <option value="">Select Supervisor</option>
                    {supervisor.map((sup) => (
                      <option key={sup.SupervisorName} value={sup.SupervisorName}>
                        {sup.SupervisorName}
                      </option>
                    ))}
                </select>
            </div>
          </div>
          <div className = "col-2">
            <div className="mb-3">
              <label htmlFor="AcNo">Ac No <b style={{color:'red'}}>*</b></label>
              <input type="text" className="form-control" id="acno" placeholder="Ac No" name="acno" 
              value={acNo} onChange={(e) => setAcNo(e.target.value)} />
            </div>
          </div>
          <div className = "col-2">
            <div className="mb-3">
              <label htmlFor="Wardno">Ward No.</label>
              <input type="text" className="form-control" id="Wardno" placeholder="Ward No" name="Wardno"
               value={wardNo} onChange={(e) => setWardNo(e.target.value)} />
            </div>
          </div>
          
          <div className="col-8 ">

          </div>
          <div className="col-2 mt-4">
            <button type="button" className="btn btn-primary" onClick={handleAddOrEdit}>
              {editMode ? 'Update' : 'Add'}
            </button>
            {editMode && (
              <button type="button" className="btn btn-secondary ms-2" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="container mt-2 mb-2" style={{ backgroundColor: '#f3f1f1' }}>
        <h3>Site Summary</h3>
          <table className="table table-bordered mt-3 mb-3" id="SiteTable">
            <thead>
              <tr>
                  <th>SRNo</th>
                  <th>Client Name</th>
                  <th>Site</th>
                  <th>Supervisor</th>
                  <th>Ward No</th>
                  <th>Ac No</th>
                  <th>Action</th>
              </tr>
            </thead>
          </table>
        </div>
    </div>
  )
}

export default ShowInfo
