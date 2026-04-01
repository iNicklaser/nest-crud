import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from "./entities/task.entity";
import {Repository} from "typeorm";
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  findAll() {
    return this.taskRepository.find();
  }

  async findOne(id: number) {
    const task = await this.taskRepository.findOneBy({ id });
    if (!task) throw new NotFoundException("Tarea con id ${id} no encontrada");
    return task;
  }

  async create(createTaskDto: CreateTaskDto) {
    const task = this.taskRepository.create({
      title:createTaskDto.title,
      description:createTaskDto.description
    }); // spread automático
  return await this.taskRepository.save(task)
  }

  async update(id: number, updateTaskDto: UpdateTaskDto) {
    const task = await this.findOne(id);
    const updatedTask = Object.assign(task, updateTaskDto);
    return await this.taskRepository.save(updatedTask);
  }

  async remove(id: number) {
    const task = await this.findOne(id);
    return await this.taskRepository.remove(task);
  }
}
