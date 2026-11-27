//const rsqldb = require('../util/reportSQLUtils');
const auth = require('../authorize');
const rsqldb = require('../util/readSQLUtils');
const utils = require('../utils');
const userManagement = require('../master/userManagementV2');
const wsqldb = require('../util/advSQLUtils');

exports.fetchAIauthorizedData = function(req, res) { 
    if (!auth.checkAuthAndSendError(req, res)) return;
    if (!auth.isTeam(req)) return utils.sendError(res, 'Not authorized');
    let aiAction1 = req.query.aiAction1 || '';
    let aiAction2 = req.query.aiAction2 || '';
    
    if(!aiAction1 && !aiAction2) return utils.sendError(res, 'Missing required parameters');
    let args = [aiAction1,aiAction2];
    let query = 'SELECT * from ops_data1 where dtype IN (?,?)';

    rsqldb.sqlquery(req, query, args, function (err, data) {
        if (err) return utils.sendError(res, 'Failed: '+err);
        if (!data || data.length < 1) return utils.sendResult(res, []);
        utils.sendResult(res, data);
    });
};

exports.fetchMastersIDs = function(req, res) { 
    if (!auth.checkAuthAndSendError(req, res)) return;
    if (!auth.isTeam(req)) return utils.sendError(res, 'Not authorized');
    let query = `Select master 
				 from master_account 
				 where status = 'active'`;
    rsqldb.sqlquery(req, query, {}, function (err, masterIds) {
        if (err) return utils.sendError(res, 'Failed: '+err);
        //if (!masterIds || masterIds.length < 1) return utils.sendResult(res, []);
        utils.sendResult(res, masterIds);
    });
};

exports.fetchTeachersData = function(req, res) { 
    if (!auth.checkAuthAndSendError(req, res)) return;
    if (!auth.isTeam(req)) return utils.sendError(res, 'Not authorized');
    var master = req.query.master;
    if(!master) return utils.sendError(res, 'MasterID field is empty');
    
    let query = `SELECT  mt.teacher, ms.pref_name AS school_name, u.school, u.schoolid AS school_id, u.subject, u.grade
	FROM master_teacher mt 
	JOIN user u 
     		ON mt.teacher = u.userid 
	LEFT JOIN master_schools ms 
     		ON mt.master = ms.master AND u.schoolid = ms.school_id 
	WHERE mt.master = ? AND mt.status = 'active'`;
    let args = [master];
    //utils.sendResult(res, [args,query]);
    rsqldb.sqlquery(req, query, args, function (err, teachersData) {
        //utils.sendResult(res, qscores);
        if (err) return utils.sendError(res, 'Failed: '+err);
        //if (!teachersData || teachersData.length < 1) return utils.sendResult(res, []);
        utils.sendResult(res, teachersData);
    });
};

exports.fetchTeacherGroupsData = function(req, res) { 
    var master = req.query.master;
    var userid = master;
    var inputObj = {};
    inputObj.master = master;
    inputObj.user = userid;
    inputObj.objectTypes = { teacher_group: ['mtg'] };
    userManagement.getQueryAddParams(req, res, inputObj, function(err, queryAddOns, valsAddOns) { 
        var vals = [ master ].concat(valsAddOns);
        var query = 'SELECT * FROM master_tgroup mtg WHERE mtg.master = ? AND mtg.status = "active" '+queryAddOns+' ORDER BY group_name';

        rsqldb.sqlquery(req, query, vals, function (err, results) {
            if (err) return utils.sendError(res, 'Failed: '+err);
            return utils.sendResult(res, results);
        });
    });
};

exports.ftAiAuth = function(req, res) {
    if (!auth.checkAuthAndSendError(req, res)) return;
    if (!auth.isTeam(req)) return utils.sendError(res, 'Not authorized');
    var userid = req.session.user.userid;
    var { dtype, uf1, uf2, status, master } = req.body;

    let query = '';
    let args = [];

    if (master) {
        if (uf2) {
            query = `
                SELECT *
                FROM master_teacher
                WHERE status = "active"
                AND teacher = (
                    SELECT teacher
                    FROM teacher_assignment
                    WHERE teacher = ? AND assignid = ?
                )
            `;
            args = [uf1, uf2];
        } else {
            query = `
                SELECT *
                FROM master_teacher
                WHERE status = "active"
                AND teacher = ?
            `;
            args = [uf1];
        }
    } else {
        if (uf2) {
            query = `
                SELECT *
                FROM user
                WHERE status = "active"
                AND userid = (
                    SELECT teacher
                    FROM teacher_assignment
                    WHERE teacher = ? AND assignid = ?
                )
            `;
            args = [uf1, uf2];
        } else {
            query = `
                SELECT *
                FROM user
                WHERE status = "active"
                AND userid = ?
            `;
            args = [uf1];
        }
    }
    rsqldb.sqlquery(req, query, args, function (err, results) {
        if(err) return utils.sendError(res, 'Failed: '+err);
        if(results.length == 0) return utils.sendError(res, 'Invalid TeacherID/Invalid assignid/Teacher might be archived');

        if(master) {
            query = 'Select * from ops_data1 where dtype = ? AND uf1 = ? AND master = ?';
            rsqldb.sqlquery(req, query, [dtype, uf1, master], function (err, results) {
                if(err) return utils.sendError(res, 'Failed: '+err);
                if(results.length == 0) {
                    query = 'INSERT INTO ops_data1 (master,dtype,uf1,uf2,status) VALUES (?,?,?,?,?)';
                    wsqldb.sqlquery(req, query, [master,dtype, uf1, uf2, status], function(err) {
                        if (err) return utils.sendError(res, 'Failed: '+ err);
                        utils.log(userid+' added a teacher user named '+uf1+' with AI Action privilege(s) into the ops_data1 table.');
                        utils.sendResult(res, 'The teacher has been granted privilege(s).');
                    });
                } else {
                    query = 'UPDATE ops_data1 od1 SET od1.status = ? WHERE od1.dtype = ? AND od1.uf1 = ? AND od1.master = ?';
                    wsqldb.sqlquery(req, query, [status, dtype, uf1, master], function(err) {
                        if (err) return utils.sendError(res, 'Failed: '+ err);
                        utils.log(userid+' updated a teacher user named '+uf1+' status to ' + status + ' into the ops_data1 table.');
                        utils.sendResult(res, 'The teacher status has been updated');
                    });
                }
            });
        } else {
            query = 'Select * from ops_data1 where dtype = ? AND uf1 = ? AND uf2 = ?';
            rsqldb.sqlquery(req, query, [dtype, uf1, uf2], function (err, results) {
                if(err) return utils.sendError(res, 'Failed: '+err);
                if(results.length == 0) {
                    query = 'INSERT INTO ops_data1 (dtype,uf1,uf2,status) VALUES (?,?,?,?)';
                    wsqldb.sqlquery(req, query, [dtype, uf1, uf2, status], function(err) {
                        if (err) return utils.sendError(res, 'Failed: '+ err);
                        utils.log(userid+' added a Free teacher user named '+uf1+' with AI Action privilege(s) into the ops_data1 table.');
                        utils.sendResult(res, 'The teacher has been granted privilege(s).');
                    });
                } else {
                    query = 'UPDATE ops_data1 od1 SET od1.status = ? WHERE od1.dtype = ? AND od1.uf1 = ?';
                    wsqldb.sqlquery(req, query, [status, dtype, uf1], function(err) {
                        if (err) return utils.sendError(res, 'Failed: '+ err);
                        utils.log(userid+' updated a Free teacher user named '+uf1+' status to ' + status + ' into the ops_data1 table.');
                        utils.sendResult(res, 'The teacher status has been updated');
                    });
                }
            });
        }
    });
};

exports.toggleStatus = function(req,res) {
    if (!auth.checkAuthAndSendError(req, res)) return;
    if (!auth.isTeam(req)) return utils.sendError(res, 'Not authorized');
    var userid = req.session.user.userid;
    var { id, status, uf1 } = req.body;
    
    let query = 'UPDATE ops_data1 od1 SET od1.status = ? WHERE id = ?';
    wsqldb.sqlquery(req, query, [status, id], function(err) {
        if (err) return utils.sendError(res, 'Failed: '+ err);
        utils.log(userid+' updated a teacher user named '+uf1+' status to ' + status + ' into the ops_data1 table.');
        utils.sendResult(res, {message: 'The status of the '+ uf1 +' has been updated to '+ status +'.'});
    });
};

exports.deleteRecord = function(req,res) {
    if (!auth.checkAuthAndSendError(req, res)) return;
    if (!auth.isTeam(req)) return utils.sendError(res, 'Not authorized');
    var userid = req.session.user.userid;
    var { id, uf1 } = req.body;
    
    let query = 'DELETE FROM ops_data1 WHERE id = ?';
    wsqldb.sqlquery(req, query, [id], function(err) {
        if (err) return utils.sendError(res, 'Failed: '+ err);
        utils.log(userid+' deleted a teacher user named '+uf1+' from the ops_data1 table.');
        utils.sendResult(res, {message: uf1+' teacher record deleted successfully'});
    });
};

exports.delete = function(req,res) {
    let query = `DELETE FROM ops_data1 WHERE dtype IN ('ai_grading','ai_authoring')`;
    wsqldb.sqlquery(req, query, {}, function(err) {
        if (err) return utils.sendError(res, 'Failed: '+ err);
        utils.sendResult(res, 'deleted');
    }); 
};

exports.addNewAccess = async function (req, res) {
    try {
        if (!auth.checkAuthAndSendError(req, res)) return;
        if (!auth.isTeam(req)) return utils.sendError(res, 'Not authorized');

        const userid = req.session.user.userid;
        let { dtype, master, uf1, uf2, modified } = req.body.recordData;

        //Normalizing
        master = (master || "").trim();
        uf2 = uf2 ? uf2.trim() : null;

        let teachers = master
            ? (Array.isArray(uf1) ? uf1 : [uf1])
            : (uf1 ? [uf1] : []);

        if (!teachers.length) {
            return utils.sendError(res, 'No teacher(s) provided');
        }
        
        const results = await Promise.allSettled(
            teachers.map(tid =>
                processTeacher(req, tid, dtype, master, uf2, modified, userid)
            )
        );

        const success = [], duplicates = [], updated = [], failed = [];

        results.forEach((r, i) => {
            const teacherId = teachers[i];

            if (r.status === 'fulfilled') {
                if (r.value === 'duplicate') duplicates.push(teacherId);
                else if (r.value === 'updated') updated.push(teacherId);
                else success.push(teacherId);
            } else {
                failed.push({ teacher: teacherId, error: r.reason });
            }
        });

        return utils.sendResult(res, {
            message: 'Processed access',
            success,
            updated,
            duplicates,
            failed
        });

    } catch (err) {
        return utils.sendError(res, 'Failed: ' + err);
    }
};

function processTeacher(req, teacherId, dtype, master, uf2, modified, userid) {
    return new Promise((resolve, reject) => {

        // ------------------ Normalize ------------------
        master = (master || "").trim();
        uf2 = uf2 ? uf2.trim() : null;

        // ------------------ Step 1: Validation ------------------
        let validationQuery = '';
        let validationArgs = [];

        if (master) {
            validationQuery = `
                SELECT 1 FROM master_teacher
                WHERE status="active" AND teacher=?
            `;
            validationArgs = [teacherId];
        } else if (uf2) {
            validationQuery = `
                SELECT 1 FROM user
                WHERE status="active"
                AND userid = (
                    SELECT teacher FROM teacher_assignment
                    WHERE teacher=? AND assignid=?
                )
            `;
            validationArgs = [teacherId, uf2];
        } else {
            validationQuery = `
                SELECT 1 FROM user
                WHERE status="active" AND userid=?
            `;
            validationArgs = [teacherId];
        }
        
        rsqldb.sqlquery(req, validationQuery, validationArgs, function (err, results) {
            if (err) return reject(err);
            if (!results.length) return reject('Invalid Entries/Selections: ' + teacherId);

            // ------------------ Step 2: Fetch Existing ------------------
            let fetchQuery = '';
            let fetchArgs = [];

            if (master) {
                // MODE 1 (ES Teacher)
                fetchQuery = `
                    SELECT * FROM ops_data1
                    WHERE dtype = ? AND master = ? AND uf1 = ?
                `;
                fetchArgs = [dtype, master, teacherId];
            } else {
                // MODE 2 (Free Teacher)
                fetchQuery = `
                    SELECT * FROM ops_data1
                    WHERE dtype = ? AND uf1 = ?
                `;
                fetchArgs = [dtype, teacherId];
            }

            rsqldb.sqlquery(req, fetchQuery, fetchArgs, function (err, rows) {
                if (err) return reject(err);

                // ============================
                // MODE 1 (MASTER)
                // ============================
                if (master) {

                    if (rows.length > 0) {
                        const row = rows[0];
                        const hasFilters = row.f1 || row.f2 || row.info;

                        // already full access
                        if (!hasFilters) {
                            return resolve('duplicate');
                        }

                        // revert filtered → full
    					const EdgeCaseQuery = `
        					UPDATE ops_data1
        					SET f1 = NULL,
            					f2 = NULL,
            					info = NULL,
            					modified = ?
        						WHERE id = ?
    						`;

                        const EdgeCaseArgs = [modified, rows[0].id];

                        return wsqldb.sqlquery(req, EdgeCaseQuery, EdgeCaseArgs, function (err) {
                            if (err) return reject(err);
                            return resolve('updated');
                        });
                    }

                    return insertNew();
                }

                // ============================
                // MODE 2 (FREE TEACHER)
                // ============================

                const hasFullAccess = rows.some(r => !r.uf2);
                const partialRows = rows.filter(r => r.uf2);

                // -------- CASE A: WITH uf2 (PARTIAL) --------
                if (uf2) {
                    if(rows[0]?.master) return reject('The teacher you are trying to provide access is a ES teacher'); 
                    
                    // If FULL exists → delete it
                    if (hasFullAccess) {
                        return wsqldb.sqlquery(req,
                            `DELETE FROM ops_data1 WHERE dtype=? AND uf1=? AND master=''`,
                            [dtype, teacherId],
                            function (err) {
                                if (err) return reject(err);
                                return insertNew();
                            }
                        );
                    }

                    // If same uf2 exists → duplicate
                    if (partialRows.some(r => r.uf2 === uf2)) {
                        return resolve('duplicate');
                    }

                    // Insert new assignId row
                    return insertNew();
                }

                // -------- CASE B: WITHOUT uf2 (FULL) --------
                else {
                    if(rows[0]?.master) return reject('The teacher you are trying to provide access is a ES teacher'); 
                    
                    // Already FULL → duplicate
                    if (hasFullAccess) return resolve('duplicate');

                    // If PARTIAL exists → delete all
                    if (partialRows.length > 0) {
                        return wsqldb.sqlquery(req,
                            `DELETE FROM ops_data1 WHERE dtype=? AND uf1=? AND master=''`,
                            [dtype, teacherId],
                            function (err) {
                                if (err) return reject(err);
                                return insertNew();
                            }
                        );
                    }

                    return insertNew();
                }

                // ------------------ INSERT HELPER ------------------
                function insertNew() {
                    let insertQuery = `
                        INSERT INTO ops_data1
                        (master, dtype, uf1, uf2, status, modified)
                        VALUES (?, ?, ?, ?, ?, ?)
                    `;

                    let insertArgs = [
                        master,
                        dtype,
                        teacherId,
                        uf2,
                        'active',
                        modified
                    ];

                    wsqldb.sqlquery(req, insertQuery, insertArgs, function (err) {
                        if (err) return reject(err);

                        utils.log(`${userid} granted ${dtype} to ${teacherId}`);
                        resolve('success');
                    });
                }
            });
        });
    });
}

exports.addNewAccessBulk = async function (req, res) {
    try {
        if (!auth.checkAuthAndSendError(req, res)) return;
        if (!auth.isTeam(req)) return utils.sendError(res, 'Not authorized');

        const userid = req.session.user.userid;
        const { records, modified } = req.body;

        if (!Array.isArray(records) || records.length === 0) {
            return utils.sendError(res, 'No records provided');
        }

        if (records.length > 2000) {
            return utils.sendError(res, 'Too many records (max 2000 allowed)');
        }

        const cleanedRecords = records
            .map(r => ({
                dtype: r.dtype?.trim(),
                master: (r.master || "").trim(),
                uf1: r.uf1?.trim(),
                uf2: r.uf2 ? r.uf2.trim() : null
            }))
            .filter(r => r.uf1 && r.dtype);

        const results = await Promise.allSettled(
            cleanedRecords.map(row =>
                processTeacher(req,row.uf1,row.dtype,row.master,row.uf2,modified,userid)
            )
        );

        const success = [], duplicates = [], updated = [], failed = [];

        results.forEach((r, i) => {
            const row = cleanedRecords[i];

            if (r.status === 'fulfilled') {
                if (r.value === 'duplicate') duplicates.push(row.uf1);
                else if (r.value === 'updated') updated.push(row.uf1);
                else success.push(row.uf1);
            } else {
                failed.push({
                    teacher: row.uf1,
                    dtype: row.dtype,
                    error: r.reason
                });
            }
        });

        return utils.sendResult(res, {
            message: 'Bulk access processed successfully',
            total: cleanedRecords.length,
            success,
            updated,
            duplicates,
            failed
        });

    } catch (err) {
        return utils.sendError(res, 'Failed: ' + err);
    }
};

exports.addNewAccessSchoollevel = async function (req, res) {
    try {
        if (!auth.checkAuthAndSendError(req, res)) return;
        if (!auth.isTeam(req)) return utils.sendError(res, 'Not authorized');

        const userid = req.session.user.userid;
        const { dtype, master, f1, f2, info, modified } = req.body.recordData;

        const result = await processSchoolLevelAccess(req,dtype,master,f1,f2,info,modified,userid);

        return utils.sendResult(res, {
            message: 'Filter-level access processed',
            ...result
        });

    } catch (err) {
        return utils.sendError(res, 'Failed: ' + err);
    }
};

async function processSchoolLevelAccess(req,dtype,master,f1,f2,info,modified,userid) {
    return new Promise((resolve, reject) => {
        const inputGrades = Array.isArray(f2) ? f2.map(g => g.trim()) : [];
        const inputSubjects = Array.isArray(info) ? info.map(s => s.trim()) : [];
        //const inputSchools = Array.isArray(f1) ? f1.map(h => h.trim()) : [];
        const inputSchools = Array.isArray(f1) ? f1.map(h => String(h).trim()) : [];

        let queryParts = [`
			SELECT mt.master, mt.teacher, u.grade, u.subject, ms.pref_name AS school_name, u.school, u.schoolid AS school_id 
            FROM master_teacher mt 
            JOIN user u ON mt.teacher = u.userid AND u.status = 'active'
            LEFT JOIN master_schools ms ON mt.master = ms.master AND u.schoolid = ms.school_id 
            WHERE mt.status = 'active' AND mt.master = ?
        `];

        let args = [master];

        if(info) appendCsvClause(queryParts, args, 'u.subject', info);
        if(f1) appendInClause(queryParts, args, 'u.schoolid', f1);
        if(f2) appendCsvClause(queryParts, args, 'u.grade', f2);

        queryParts.push(`LIMIT 5000`);

        const query = queryParts.join(' ');

        rsqldb.sqlquery(req, query, args, async function (err, teachersList) {
            if (err) return reject(err);
            if (!teachersList.length) return reject('Teachers not found');

            const results = await Promise.allSettled(
                teachersList.map(row => {
                    // spliting DB values
                    const teacherGrades = row.grade ? row.grade.split(',').map(g => g.trim()) : [];
                    const teacherSubjects = row.subject ? row.subject.split(',').map(s => s.trim()) : [];

                    // intersection logic
                    const validGrades = inputGrades.length ? teacherGrades.filter(g => inputGrades.includes(g)) : teacherGrades;
                    const validSubjects = inputSubjects.length ? teacherSubjects.filter(s => inputSubjects.includes(s)) : teacherSubjects;

                    return upsertTeacherAccessByFilter(req, row.teacher, row.master, row.school_id, row.school_name, row.school, validGrades.join(','), validSubjects.join(','), dtype, modified, userid, inputSchools, inputGrades, inputSubjects);
                })
            );

            const success = [];
            const updated = [];
            const duplicates = [];
            const failed = [];

            results.forEach((r, i) => {
                const teacherId = teachersList[i].teacher;

                if (r.status === 'fulfilled') {
                    if (r.value === 'updated') updated.push(teacherId);
                    else if (r.value === 'duplicate') duplicates.push(teacherId);
                    else success.push(teacherId);
                } else {
                    failed.push({
                        teacher: teacherId,
                        error: r.reason
                    });
                }
            });

            resolve({
                success,
                updated,
                duplicates,
                failed
            });
        });
    });
}

function appendCsvClause(queryParts, args, column, values) {
    if (!Array.isArray(values) || values.length === 0) return;

    const normalizedColumn = `REPLACE(${column}, ', ', ',')`;

    const conditions = values
        .map(() => `FIND_IN_SET(?, ${normalizedColumn})`)
        .join(' OR ');

    queryParts.push(`AND (${conditions})`);
    args.push(...values);
}

function appendInClause(queryParts, args, column, values) {
    if (!Array.isArray(values) || values.length === 0) return;

    const placeholders = values.map(() => '?').join(',');
    queryParts.push(`AND ${column} IN (${placeholders})`);
    args.push(...values);
}

function upsertTeacherAccessByFilter(req,teacherId,master,f1,school_name,school,f2,info,dtype,modified,userid,inputSchools, inputGrades, inputSubjects) {
    return new Promise((resolve, reject) => {
        let f3 = school_name || school;
        const fetchQuery = `
            SELECT id, f1, f2, info
            FROM ops_data1
            WHERE dtype = ? AND master = ? AND uf1 = ?
        `;

        const fetchArgs = [dtype, master, teacherId];

        rsqldb.sqlquery(req, fetchQuery, fetchArgs, function (err, rows) {
            if (err) return reject(err);
            
            const f1Value = f1 || null;
            const f2Value = f2 || null;
            const infoValue = info || null;
            
            if (rows.length > 0) {
                const row = rows[0];
                const isF1Match = row.f1 === f1Value; 
                const isF2Match = isSubset(row.f2, f2Value);
                const isInfoMatch = isSubset(row.info, infoValue);

                if (isF1Match && isF2Match && isInfoMatch) {
                    return resolve('duplicate');
                }
                
                const mergedF2 = mergeCSV(row.f2, f2Value);
                const mergedInfo = mergeCSV(row.info, infoValue);
                
                let updateQuery, updateArgs;
            
                if(!inputSchools.length && !inputGrades.length && !inputSubjects.length) {
                    return resolve('updated');
                } else if(inputSchools.length && !inputGrades.length && !inputSubjects.length) {
                    updateQuery = `
									UPDATE ops_data1
									SET f1 = ?, 
									modified = ?,
									f3 = ?
									WHERE id = ?
									`;
                    updateArgs = [f1Value,modified,f3,row.id];
                } else if(!inputSchools.length && inputGrades.length && !inputSubjects.length) {
                    updateQuery = `
									UPDATE ops_data1
									SET f2 = ?, 
									modified = ?
									WHERE id = ?
									`;
                    updateArgs = [mergedF2,modified,row.id];
                } else if(!inputSchools.length && !inputGrades.length && inputSubjects.length) {
                    updateQuery = `
									UPDATE ops_data1
									SET info = ?, 
									modified = ?
									WHERE id = ?
									`;
                    updateArgs = [mergedInfo,modified,row.id];
                } else if(inputSchools.length && inputGrades.length && !inputSubjects.length) {
                    updateQuery = `
									UPDATE ops_data1
									SET f1 = ?, 
									f2 = ?, 
									modified = ?,
									f3 = ?
									WHERE id = ?
									`;
                    updateArgs = [f1Value,mergedF2,modified,f3,row.id];
                } else if(!inputSchools.length && inputGrades.length && inputSubjects.length) {
                    updateQuery = `
									UPDATE ops_data1
									SET f2 = ?, 
									info = ?, 
									modified = ?
									WHERE id = ?
									`;
                    updateArgs = [mergedF2,mergedInfo,modified,row.id];
                } else if(inputSchools.length && !inputGrades.length && inputSubjects.length) {
                    updateQuery = `
									UPDATE ops_data1
									SET f1 = ?, 
									info = ?, 
									modified = ?,
									f3 = ?
									WHERE id = ?
									`;
                    updateArgs = [f1Value,mergedInfo,modified,f3,row.id];
                } else {
                    updateQuery = `
									UPDATE ops_data1
									SET f1 = ?, 
									f2 = ?, 
									info = ?, 
									modified = ?,
									f3 = ?
									WHERE id = ?
									`;
                    updateArgs = [f1Value,mergedF2,mergedInfo,modified,f3,row.id];
                }

                return wsqldb.sqlquery(req, updateQuery, updateArgs, function (err) {
                    if (err) return reject(err);
                    return resolve('updated');
                });
            }
            
            let insertQuery, insertArgs;
            
            if(!inputSchools.length && !inputGrades.length && !inputSubjects.length) {
                insertQuery = `
                INSERT INTO ops_data1
                (dtype, master, uf1, status, modified)
                VALUES (?, ?, ?, ?, ?)
            `;
                insertArgs = [dtype,master,teacherId,'active',modified];
            } else if(inputSchools.length && !inputGrades.length && !inputSubjects.length) {
                insertQuery = `
                INSERT INTO ops_data1
                (dtype, master, uf1, f1, status, modified, f3)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `;
               insertArgs = [dtype,master,teacherId,f1Value,'active',modified,f3];
            } else if(!inputSchools.length && inputGrades.length && !inputSubjects.length) {
                insertQuery = `
                INSERT INTO ops_data1
                (dtype, master, uf1, f2, status, modified)
                VALUES (?, ?, ?, ?, ?, ?)
            `;
                insertArgs = [dtype,master,teacherId,f2Value,'active',modified];
            } else if(!inputSchools.length && !inputGrades.length && inputSubjects.length) {
                insertQuery = `
                INSERT INTO ops_data1
                (dtype, master, uf1, info, status, modified)
                VALUES (?, ?, ?, ?, ?, ?)
            `;
                insertArgs = [dtype,master,teacherId,infoValue,'active',modified];
            } else if(inputSchools.length && inputGrades.length && !inputSubjects.length) {
                insertQuery = `
                INSERT INTO ops_data1
                (dtype, master, uf1, f1, f2, status, modified, f3)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `;
                insertArgs = [dtype,master,teacherId,f1Value,f2Value,'active',modified,f3];
            } else if(!inputSchools.length && inputGrades.length && inputSubjects.length) {
                insertQuery = `
                INSERT INTO ops_data1
                (dtype, master, uf1, f2, info, status, modified)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `;
                insertArgs = [dtype,master,teacherId,f2Value,infoValue,'active',modified];
            } else if(inputSchools.length && !inputGrades.length && inputSubjects.length) {
                insertQuery = `
                INSERT INTO ops_data1
                (dtype, master, uf1, f1, info, status, modified, f3)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `;
                insertArgs = [dtype,master,teacherId,f1Value,infoValue,'active',modified,f3];
            } else {
                insertQuery = `
                INSERT INTO ops_data1
                (dtype, master, uf1, f1, f2, info, status, modified, f3)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;
                insertArgs = [dtype,master,teacherId,f1Value,f2Value,infoValue,'active',modified,f3];
            }

            wsqldb.sqlquery(req, insertQuery, insertArgs, function (err) {
                if (err) return reject(err);

                utils.log(`${userid} inserted access for ${teacherId}`);
                resolve('success');
            });
        });
    });
}

function toArray(str) {
    if (!str) return [];
    return [...new Set(str.split(',').map(v => v.trim()).filter(Boolean))];
}

function isSubset(existingStr, newStr) {
    const existing = toArray(existingStr);
    const incoming = toArray(newStr);

    return incoming.every(val => existing.includes(val));
}

function mergeCSV(existingStr, newStr) {
    const existing = toArray(existingStr);
    const incoming = toArray(newStr);

    return [...new Set([...existing, ...incoming])].join(',');
}

exports.addNewAccessSchoollevelBulk = async function (req, res) {
    try {
        if (!auth.checkAuthAndSendError(req, res)) return;
        if (!auth.isTeam(req)) return utils.sendError(res, 'Not authorized');

        const userid = req.session.user.userid;
        const { records, modified } = req.body;

        if (!Array.isArray(records) || !records.length) {
            return utils.sendError(res, 'No records provided');
        }

        if (records.length > 1000) {
            return utils.sendError(res, 'Too many records (max 1000)');
        }
        
        const results = [];

        for (const row of records) {
            try {
                let f1 = [];

                if (row.f3 && row.f3.length) {
                    f1 = await fetchSchoolIDs(req, row.master, row.f3);
                }

                const result = await processSchoolLevelAccess(req,row.dtype,row.master,f1 || [],row.f2 || [],row.info || [],modified,userid);

                results.push({
                    status: 'fulfilled',
                    value: result
                });

            } catch (err) {
                results.push({
                    status: 'rejected',
                    reason: err
                });
            }
        }

        const success = [];
        const updated = [];
        const duplicates = [];
        const failed = [];

        results.forEach((r, i) => {
            const row = records[i];

            if (r.status === 'fulfilled') {
                success.push(...r.value.success);
                updated.push(...r.value.updated);
                duplicates.push(...r.value.duplicates);
                failed.push(...r.value.failed);
            } else {
                failed.push({
                    master: row.master,
                    error: r.reason
                });
            }
        });

        return utils.sendResult(res, {
            message: 'Bulk filter-level access processed',
            total: records.length,
            success,
            updated,
            duplicates,
            failed
        });

    } catch (err) {
        return utils.sendError(res, 'Failed: ' + err);
    }
};

function fetchSchoolIDs(req, master, f3) {
    return new Promise((resolve, reject) => {
        const inputSchoolNames = Array.isArray(f3) ? f3.map(s => s.trim()) : [];

        const query = `
            SELECT school_id 
            FROM master_schools
            WHERE master = ? AND pref_name IN (?)
        `;

         rsqldb.sqlquery(req, query, [master, inputSchoolNames], function (err, rows) {
            if (err) return reject(err);
            if (!rows.length) return reject('SchoolIds not found');

            const ids = rows.map(r => r.school_id);
            resolve(ids);
        });
    });
}